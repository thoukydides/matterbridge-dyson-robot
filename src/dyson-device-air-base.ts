// Matterbridge plugin for Dyson robot vacuum and air treatment devices
// Copyright © 2025-2026 Alexander Thoukydides

import {
    DysonDevice,
    DysonDeviceConstructorParams,
    DysonEntityDescription
} from './dyson-device-base.js';
import {
    DysonMqttAir,
    DysonMqttProductState,
    DysonMqttStatusAir
} from './dyson-mqtt-air.js';
import { EntityName } from './config-types.js';
import {
    FanControl,
    ResourceMonitoring
} from 'matterbridge/matter/clusters';
import { assertIsDefined, tryListener } from './utils.js';
import { DysonMqttStatus } from './dyson-mqtt.js';
import {
    EndpointsAir,
    EndpointOptionsAir,
    EndpointOptionsAirSensors,
    UpdateAirFilterMonitoring,
    UpdateAirFilterMonitoringSingle,
    UpdateAirFan
} from './endpoint-air.js';
import { PLUGIN_URL, VENDOR_ID, VENDOR_NAME } from './settings.js';
import { mapDysonAirSensorStatus } from './dyson-device-air-quality.js';
import {
    DysonAirAnemometerControlProfile,
    DysonAirAnemometerControlTilt,
    DysonAirAutoMode,
    DysonAirFanAutoPower,
    DysonAirFanDirection,
    DysonAirFanPower,
    DysonAirFanSpeed,
    DysonAirFanState,
    DysonAirNightMode,
    DysonAirOscillation,
    DysonAirTiltAngle,
    DysonAirTiltOscillation
} from './dyson-air-types.js';
import { ifValueChanged } from './decorator-changed.js';
import { EndpointBase } from './endpoint-base.js';
import { VendorId } from 'matterbridge/matter';
import { DysonAirSerialise } from './dyson-device-air-serialise.js';
import { DysonAirFaultLogger } from './dyson-device-air-faults.js';

// Mappings between FanMode and SpeedSetting
const FAN_MODE_TO_SPEED_LOW     = 1;
const FAN_MODE_TO_SPEED_MEDIUM  = 5;
const FAN_MODE_TO_SPEED_HIGH    = 10;
const SPEED_TO_FAN_MODE_LOW     = 3; // 1~3: Low
const SPEED_TO_FAN_MODE_MEDIUM  = 6; // 4~6: Medium, 7~9: High

// Lifetime of a Pure (Hot+)Cool Link HEPA filter in operational hours
const PURE_LINK_FILTER_HOURS = 4300;

// Filter lifetime thresholds
const FILTER_CRITICAL =  0; // %
const FILTER_WARNING  = 10; // %

// A Dyson air treatment device
export abstract class DysonDeviceAirBase extends DysonDevice<DysonMqttAir> {

    // The MQTT client and status update listener
    static override readonly mqttConstructor = DysonMqttAir;
    mqttListener:       () => void;
    serialise:          DysonAirSerialise;

    // The air purifier device endpoints
    endpoints?:         EndpointsAir;

    // Fault code handlers
    faultLogger:        DysonAirFaultLogger;

    // Supported features
    hasBreeze:          boolean;
    hasHepaFilter:      boolean;
    hasCarbonFilter:    boolean;
    hasDirection:       boolean;
    hasLeftRight:       boolean;
    hasUpDown:          boolean;

    // Construct a new Dyson device instance
    constructor(...args: DysonDeviceConstructorParams<DysonMqttAir>) {
        super(...args);

        // Identify supported features from the presence of MQTT values
        const { status } = this.mqtt;
        this.hasBreeze          = status.ancp !== undefined;
        this.hasHepaFilter      = status.hflr !== undefined || status.filf !== undefined;
        this.hasCarbonFilter    = status.cflr !== undefined;
        this.hasDirection       = status.fdir !== undefined;
        this.hasLeftRight       = status.oson !== undefined;
        this.hasUpDown          = status.oton !== undefined;

        // Prepare fault code logger
        this.faultLogger = new DysonAirFaultLogger(this.log, this.api);

        // Prepare a listener for MQTT updates
        this.mqttListener = tryListener(this.mqtt, () =>
            this.updateClusterAttributes(this.mqtt.status));

        // Prepare a set state command serialiser
        const flushChanged = () => { this.changed.flush(); };
        this.serialise = new DysonAirSerialise(this.log, this.mqtt, flushChanged);
    }

    // Create the endpoint for this device
    makeEndpoints(validatedNames: EntityName[]): EndpointsAir {
        const endpointOptions = this.getEndpointOptions(validatedNames);
        return new EndpointsAir(this.log, this.config, endpointOptions);
    }

    // Install handlers
    installHandlers(endpoints: EndpointsAir): void {
        endpoints.setFanControlHandlers({
            onOff: onOff => this.setPower(onOff),
            airflowDirection: airflowDirection =>
                this.setDirection(airflowDirection === FanControl.AirflowDirection.Forward),
            fanMode: fanMode => {
                switch (fanMode) {
                case FanControl.FanMode.Auto:   return this.setFanAuto();
                case FanControl.FanMode.Off:    return this.setFanSpeed(0);
                case FanControl.FanMode.Low:    return this.setFanSpeed(FAN_MODE_TO_SPEED_LOW);
                case FanControl.FanMode.Medium: return this.setFanSpeed(FAN_MODE_TO_SPEED_MEDIUM);
                default:                        return this.setFanSpeed(FAN_MODE_TO_SPEED_HIGH);
                }
            },
            percentSetting: async percentSetting => {
                assertIsDefined(percentSetting);
                await this.setFanSpeed(Math.ceil(percentSetting / 10));
            },
            rockSetting: async rockSetting => {
                if (this.hasLeftRight)  await this.setOscillateLeftRight(!!rockSetting.rockLeftRight);
                if (this.hasUpDown)     await this.setOscillateUpDown(!!rockSetting.rockUpDown);
            },
            speedSetting: async speedSetting => {
                assertIsDefined(speedSetting);
                await this.setFanSpeed(speedSetting);
            },
            windSetting: async windSetting => {
                await this.setNightMode(!!windSetting.sleepWind);
                if (this.hasBreeze)     await this.setOscillateBreeze(!!windSetting.naturalWind);
            }
        });
    }

    // Determine the supported endpoints and their options
    getEndpointOptions(validatedNames: EntityName[]): EndpointOptionsAir {
        const endpointOptions: EndpointOptionsAir = {
            id:                     this.uniqueId,
            matterbridgeDeviceName: this.deviceName,
            validatedNames,
            basicInformation: {
                nodeLabel:          this.deviceName,
                partNumber:         this.modelNumber,
                productId:          this.productId,
                productLabel:       this.modelNumber,
                productName:        this.modelName,
                productUrl:         PLUGIN_URL,
                serialNumber:       this.serialNumber,
                softwareVersion:    this.firmwareVersion ?? this.mqtt.status.version,
                uniqueId:           this.uniqueId,
                vendorId:           VendorId(VENDOR_ID),
                vendorName:         VENDOR_NAME
            },
            fanControl: {
                rockSupport:        new FanControl.Rock({
                    rockLeftRight:  this.hasLeftRight,
                    rockUpDown:     this.hasUpDown,
                    rockRound:      false
                }),
                windSupport:        new FanControl.Wind({
                    sleepWind:      true, // Night mode
                    naturalWind:    this.hasBreeze
                }),
                directionSupport:   this.hasDirection
            },
            hepaFilter:             this.hasHepaFilter ? {
                filterPartNumbers:  this.classStatic.filters.hepa
            } : undefined,
            carbonFilter:           this.hasCarbonFilter ? {
                filterPartNumbers:  this.classStatic.filters.carbon
            } : undefined,
            sensors:                this.getSensorSupport()
        };
        return endpointOptions;
    }

    // Determine which optional sensors are supported
    getSensorSupport(): EndpointOptionsAirSensors {
        const sensors = mapDysonAirSensorStatus(this.log, this.mqtt.status);
        return {
            temperature:    sensors.temperature !== undefined,
            humidity:       sensors.humidity    !== undefined,
            voc:            sensors.voc         !== undefined,
            co2:            sensors.co2         !== undefined,
            nox:            sensors.nox         !== undefined,
            hcho:           sensors.hcho        !== undefined,
            pm25:           sensors.pm25        !== undefined,
            pm10:           sensors.pm10        !== undefined
        };
    }

    // List of endpoint function names and descriptions to validate
    override getEntities(): DysonEntityDescription[] {
        const sensors = mapDysonAirSensorStatus(this.log, this.mqtt.status);
        const entities: DysonEntityDescription[] = [{
            name:           'Air Purifier',
            description:    'Fan speed/oscillation control and filter monitoring'
        }, {
            name:           'Air Quality Sensor',
            description:    'Environmental sensor measurements'
        }, {
            name:           'Composed Air Purifier',
            description:    'Air purifier with integrated thermostat and sensors'
        }];
        if (sensors.temperature !== undefined) entities.push({
            name:           'Temperature Sensor',
            description:    'Temperature measurement'
        });
        if (sensors.humidity !== undefined) entities.push({
            name:           'Humidity Sensor',
            description:    'Relative humidity measurement'
        });
        return entities;
    }

    // Retrieve the root device endpoints after validation
    override getEndpoints(validatedNames: EntityName[]): EndpointBase[] {
        this.endpoints ??= this.makeEndpoints(validatedNames);
        return this.endpoints.bridgedNodeEndpoints;
    }

    // Start the device after the endpoints are active
    override async start(): Promise<void> {
        assertIsDefined(this.endpoints);
        this.mqtt.on('status', this.mqttListener);
        this.installHandlers(this.endpoints);
        await this.updateClusterAttributes(this.mqtt.status);
    }

    // Stop the device when Matterbridge is shutting down
    override async stop(): Promise<void> {
        this.mqtt.off('status', this.mqttListener);
        await super.stop();
    }

    // Switch the fan on or off (without changing auto mode, if possible)
    async setPower(powerOn: boolean): Promise<void> {
        const { fpwr } = this.mqtt.status;
        if (powerOn) {
            await this.setState('Switching on', {}); // (sets an appropriate on state)
        } else {
            await this.setState('Switching off',
                                fpwr ? { fpwr: DysonAirFanPower.Off }       // Non-Link
                                     : { fmod: DysonAirFanAutoPower.Off }); // Link models
        }
    }

    // Switch the fan on in auto mode
    async setFanAuto(): Promise<void> {
        const { auto } = this.mqtt.status;
        await this.setState('Enabling auto mode',
                            auto ? { auto: DysonAirAutoMode.Auto }       // Non-Link
                                 : { fmod: DysonAirFanAutoPower.Auto }); // Link models
    }

    // Set the airflow direction (all except Link models)
    async setDirection(forward: boolean): Promise<void> {
        const direction = forward ? 'Forward' : 'Backward';
        await this.setState(`${direction} airflow`,
                            { fdir: DysonAirFanDirection[direction] });
    }

    // Set the fan speed
    async setFanSpeed(speed: number): Promise<void> {
        // Quantize and range check the speed
        const fnsp = Math.min(Math.round(speed), 10);
        if (fnsp < 1) {
            this.log.info('Fan speed set to 0; turning power off');
            return this.setPower(false);
        }

        // Set the speed, ensuring that auto mode is disabled
        const { auto } = this.mqtt.status;
        await this.setState(`Setting fan speed to ${fnsp}`,
                            auto ? { fnsp, auto: DysonAirAutoMode.Manual }          // Non-Link
                                 : { fnsp, fmod: DysonAirFanAutoPower.Manual });    // Link models
    }

    // Set night mode
    async setNightMode(night: boolean): Promise<void> {
        const nightMode = night ? 'Night' : 'Day';
        await this.setState(`${nightMode} mode`,
                            { nmod: DysonAirNightMode[nightMode] });
    }

    // Set horizontal oscillation (all except Big+Quiet models)
    async setOscillateLeftRight(oscillate: boolean): Promise<void> {
        // Some models use different values when idle
        const { oson, osal, osau, ancp } = this.mqtt.status;
        const isIdle = oson === DysonAirOscillation.FixedIdle
                    || oson === DysonAirOscillation.OscillatingIdle;
        if (oscillate) {
            // Angle-capable models require the angle set when enabling oscillation
            await this.setState('Enabling left/right oscillation',
                                { oson: DysonAirOscillation[isIdle ? 'OscillatingIdle' : 'Oscillating'], osal, osau, ancp });
        } else {
            // Disable oscillation
            await this.setState('Disabling left/right oscillation',
                                { oson: DysonAirOscillation[isIdle ? 'FixedIdle' : 'Fixed'] });
        }
    }

    // Set vertical oscillation (Big+Quiet models only)
    async setOscillateUpDown(oscillate: boolean): Promise<void> {
        const status: DysonMqttProductState = {};
        if (oscillate) {
            // Enable oscillation in breeze mode
            status.oton = DysonAirTiltOscillation.Oscillating;
            status.anct = DysonAirAnemometerControlTilt.Breeze;
            status.otal = DysonAirTiltAngle.Breeze;
            status.otau = DysonAirTiltAngle.Breeze;
        } else {
            // Disable oscillation
            status.oton = DysonAirTiltOscillation.Fixed;
            status.anct = DysonAirAnemometerControlTilt.Custom;
            const { otal, otau } = this.mqtt.status;
            if (otal === DysonAirTiltAngle.Breeze || otau === DysonAirTiltAngle.Breeze) {
                // Set an arbitrary tilt angle if breeze mode was enabled
                status.otal = DysonAirTiltAngle.Degrees0;
                status.otau = DysonAirTiltAngle.Degrees0;
            }
        }
        await this.setState(`${oscillate ? 'Enabling' : 'disabling'} up/down oscillation`, status);
    }

    // Set breeze oscillation and fan speed (Humidify models only)
    async setOscillateBreeze(breeze: boolean): Promise<void> {
        const status: DysonMqttProductState = {
            oson: DysonAirOscillation.Oscillating
        };
        if (breeze) {
            // Enable oscillation in breeze mode
            status.ancp = DysonAirAnemometerControlProfile.Breeze;
        } else {
            // Enable non-breeze oscillation
            const { ancp } = this.mqtt.status;
            if (ancp === DysonAirAnemometerControlProfile.Breeze) {
                // Set an arbitrary oscillation angle if breeze mode was enabled
                status.ancp = DysonAirAnemometerControlProfile.Degrees180;
            }
        }
        await this.setState(`${breeze ? 'Enabling' : 'disabling'} breeze oscillation`, status);
    }

    // Send an MQTT command to set the product state
    async setState(description: string, productState: DysonMqttProductState): Promise<void> {
        // Also switch to an active power state, unless an alternative specified
        const { fpwr, fmod } = this.mqtt.status;
        if (fpwr === DysonAirFanPower.Off)      productState.fpwr ??= DysonAirFanPower.On;          // Non-Link
        if (fmod === DysonAirFanAutoPower.Off)  productState.fmod ??= DysonAirFanAutoPower.Manual;  // Link models

        // No action required unless state is actually being set
        if (!Object.keys(productState).length) {
            this.log.debug('No state change required');
            return;
        }

        // Queue the MQTT command
        await this.serialise.setState(description, productState);
    }

    // Update cluster attributes when the MQTT status is updated
    @ifValueChanged
    async updateClusterAttributes(
        status: DysonMqttStatus<DysonMqttStatusAir>
    ): Promise<void> {
        if (this.serialise.ignoreMqttUpdates) {
            this.log.info('Ignoring status update whilst command pending');
        } else {
            // Update the cluster attributes
            const fanStatus = this.mapDysonFanControlStatus(status);
            const filterStatus = this.mapDysonFilterStatus(status);
            const sensorStatus = mapDysonAirSensorStatus(this.log, status);
            await Promise.all([
                this.endpoints?.updateReachable(status.reachable),
                this.endpoints?.updateFanControl(fanStatus),
                this.endpoints?.updateFilterMonitoring(filterStatus),
                this.endpoints?.updateSensors(sensorStatus)
            ]);
        }

        // Log changes to the active product faults
        await this.faultLogger.update(status.productErrors, status.productWarnings);
    }

    // Convert the status to On/Off and Fan Control cluster attributes
    mapDysonFanControlStatus(status: DysonMqttStatus<DysonMqttStatusAir>): UpdateAirFan {
        const { ancp, auto, fdir, fpwr, fmod, fnsp, fnst, nmod, oson, oton } = status;

        // Start by determining the actual device state
        const onOff = fpwr ? fpwr !== DysonAirFanPower.Off          // Non-Link
                           : fmod !== DysonAirFanAutoPower.Off;     // Link models
        const isAuto = auto === DysonAirAutoMode.Auto               // Non-Link
                    || fnsp === DysonAirFanSpeed.Auto;              // Link
        const isSpinning = fnst === DysonAirFanState.Running;

        // Link models do not preserve speed setting in auto, so default to max
        let speedSetting: number | null = typeof fnsp === 'number' ? fnsp : 10;

        // Start by mapping the speed to a mode
        let fanMode = FanControl.FanMode[
            speedSetting <= SPEED_TO_FAN_MODE_LOW    ? 'Low'
          : speedSetting <= SPEED_TO_FAN_MODE_MEDIUM ? 'Medium' : 'High'];
        let speedCurrent: number;
        if (!onOff) {
            // Off, fan stopped
            speedCurrent = 0;
            fanMode = FanControl.FanMode.Off;
            speedSetting = 0;
        } else {
            if (isAuto) {
                // Auto mode: assume fan either at maximum speed or stopped
                fanMode = FanControl.FanMode.Auto;
                speedSetting = null;
                speedCurrent = isSpinning ? 10 : 0;
            } else {
                // Manual mode: the fan is at the requested speed
                speedCurrent = speedSetting;
            }
        }

        // Night mode
        const sleepWind = nmod === DysonAirNightMode.Night;

        // Airflow direction
        let airflowDirection: FanControl.AirflowDirection | undefined;
        if (this.hasDirection && fdir) {
            // Non-Link models only
            airflowDirection = FanControl.AirflowDirection[
                fdir === DysonAirFanDirection.Forward ? 'Forward' : 'Reverse'];
        }

        // Various oscillation modes
        let rockLeftRight = false, rockUpDown = false, naturalWind = false;
        if (this.hasLeftRight) {
            // All except Big+Quiet models
            rockLeftRight = oson === DysonAirOscillation.Oscillating
                         || oson === DysonAirOscillation.OscillatingIdle;
        }
        if (this.hasUpDown) {
            // Big+Quiet models only
            rockUpDown = oton === DysonAirTiltOscillation.Oscillating;
        }
        if (this.hasBreeze) {
            // Humidify+Cool models only
            naturalWind = ancp === DysonAirAnemometerControlProfile.Breeze;
        }

        // Return the mapped values
        let rockSetting: FanControl.Rock | undefined;
        if (this.hasLeftRight || this.hasUpDown) rockSetting = new FanControl.Rock({ rockLeftRight, rockUpDown });
        return {
            airflowDirection,
            fanMode,
            onOff,
            percentCurrent: speedCurrent * 10,
            percentSetting: speedSetting === null ? null : speedSetting * 10,
            rockSetting,
            speedCurrent,
            speedSetting,
            windSetting:    new FanControl.Wind({ sleepWind, naturalWind })
        };
    }

    // Convert the status to Filter Monitoring cluster attributes
    mapDysonFilterStatus(status: DysonMqttStatus<DysonMqttStatusAir>): UpdateAirFilterMonitoring {
        const filterStatus = (percent: number | string | undefined): UpdateAirFilterMonitoringSingle => {
            const inPlaceIndicator = typeof percent === 'number';
            const condition = inPlaceIndicator ? percent : 0;
            const changeIndication = ResourceMonitoring.ChangeIndication[
                condition <= FILTER_CRITICAL ? 'Critical'
                : condition <= FILTER_WARNING  ? 'Warning' : 'Ok'];
            return { condition, changeIndication, inPlaceIndicator };
        };

        // HEPA filter remaining life
        let hepaPercent = status.hflr;
        if (status.filf !== undefined) {
            // For Pure (Hot+)Cool Link convert remaining hours to percentage
            hepaPercent = Math.round(status.filf * 100 / PURE_LINK_FILTER_HOURS);
        }

        // Convert the filter status to Matter attribute representation
        return {
            hepa:   this.hasHepaFilter   ? filterStatus(hepaPercent) : undefined,
            carbon: this.hasCarbonFilter ? filterStatus(status.cflr) : undefined
        };
    }
}