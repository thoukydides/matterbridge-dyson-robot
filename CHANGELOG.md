# Changelog

All notable changes to this project will be documented in this file.

## [Unreleased]

## [v1.14.7] - 2026-12-21
### Added
* Accept additional manifest capabilities for R2 Nurovi Wash+Dry. (#56)
### Fixed
* Treat all `ENV-DATA` sensors as optional, for HushJet Compact HJ10. (#55)
### Changed
* Updated dependencies.

## [v1.14.6] - 2026-12-06
### Fixed
* Accept HushJet Compact HJ10 fan night speed set to 0. (#55)
* Accept devices that have been controlled via Siri Shortcuts. (#55)
### Changed
* Updated dependencies.

## [v1.14.5] - 2026-12-04
### Fixed
* Matter attribute strings are now truncated to the required number of octets instead of UTF-16 characters. (#54)
### Changed
* Updated dependencies.

## [v1.14.4] - 2026-11-29
### Fixed
* Accept 360 Vis Nav cleaned area maps without dust level data.
### Changed
* Updated dependencies.

## [v1.14.3] - 2026-11-10
### Added
* Accept additional API request and MQTT message formats for R2 Nurovi.

## [v1.14.2] - 2026-11-10
### Changed
* Restored setting 360 Vis Nav current area during global cleans.

## [v1.14.1] - 2026-11-09
### Added
* Accept additional API request and MQTT message formats for R2 Nurovi. (#53)
### Changed
* Updated dependencies.

## [v1.14.0] - 2026-11-04
### Changed
* *Vacuum* and *Mop* ModeTags applied to RVC Clean Mode more consistently to improve display in Apple Home. (#53)

## [v1.13.4] - 2026-11-01
### Changed
* Mapping between Dyson zones and Matter areas is now persistent and updated whenever the maps are edited.
* Updated dependencies.

## [v1.13.3] - 2026-10-24
### Added
* Details of fault codes for R2 Nurovi Wash+Dry. (#50)
* Accept additional manifest capability for R2 Nurovi Wash+Dry. (#50)

## [v1.13.2] - 2026-10-22
### Added
* Mapped `AZ` product country code to New Zealand for use in subsequent API requests. (#52)
* Accept additional API request and MQTT message formats for Spot+Scrub Ai. (#51)
### Fixed
* The Air Quality Sensor device only include Temperature and Humidity Sensor definitions when those clusters are being included.
* Compatibility with Matterbridge version 3.11.0.

## [v1.13.1] - 2026-10-21
### Added
* Accept `REQUEST-CURRENT-FAULTS` command for robot vacuums. (#51)
* Masking of AWS IoT cloud and local broker credentials in the log. (#50)
### Fixed
* Corrected error message for unrecognised MQTT messages. (#51)
* Avoid triggering spurious `RvcOperationalState.operationalError` attribute change messages for robot vacuums. (#50)
* Handle Spot+Scrub Ai and R1/R2/R3 Nurovi live cleaning map unavailability and missing fields at the start of a clean. (#50)
* Continue polling Spot+Scrub Ai and R1/R2/R3 Nurovi live cleaning map after clean finishes. (#50)
### Changed
* JDM `charge_state` used to improve battery charging indication for Spot+Scrub Ai and R1/R2/R3 Nurovi. (#50)
* Updated dependencies.

## [v1.13.0] - 2026-10-20
### Fixed
* Corrected MQTT types and command response checking for R2 Nurovi Wash+Dry (may also improve Spot+Scrub Ai compatibility). (#50, #51)
### Changed
* Improved masking of device serial numbers in the log, including when hex encoded.
* Rewrote validation of received MQTT messages to improve maintainability.
* Spot+Scrub Ai and R1/R2/R3 Nurovi JDM properties are only polled when a connection is (re)established. (#50)

## [v1.12.5] - 2026-10-17
### Added
* Accept additional manifest capability for R2 Nurovi Wash+Dry. (#50)

## [v1.12.4] - 2026-10-16
### Fixed
* Handle 360 Vis Nav removing current map from its status reports before removing the zone cleaning status. (#49)
### Changed
* Updated dependencies.

## [v1.12.3] - 2026-10-14
### Removed
* Explicit set of Spot+Scrub Ai active map for zone clean; this is handled automatically. (#46)
### Changed
* More robust handling of `/command/jdm` and `/status/jdm` MQTT messages. (#46)
* Updated dependencies.

## [v1.12.2] - 2026-10-13
### Added
* When starting a zone clean on a Spot+Scrub Ai the target map is activated before starting the clean to avoid reverting to a global clean. (#46)
* Additional Spot+Scrub Ai fault codes (including non-fault status updates). (#46)
* Expected `/command/jdm` and `/status/jdm` MQTT message formats are validated, and Spot+Scrub Ai properties are polled. (#46)

## [v1.12.1] - 2026-10-08
### Added
* MQTT messages using RFC8949 Concise Binary Object Representation (CBOR) are now decoded.
* Minimal parsing of `/status/summary` MQTT root topic for air treatment devices, and the `/command/jdm` and `/status/jdm` topics for applicable robot vacuums.
### Changed
* `wildcardTopic` configuration option uses device-specific MQTT wildcard topic with Remote Account connections instead of just subscribing to the `/command` topic.
* Updated API and MQTT type definitions.
### Fixed
* Avoid sending an empty `STATE-SET` command to air treatment devices when they are already switched on.

## [v1.12.0] - 2026-10-06
### Added
* Added support for Dyson Purifier Hot+Cool (HP14), Dyson HushJet Big+Quiet Purifier (BP10), Dyson HushJet Purifier Compact HJ10 (SP01), Dyson HushJet Hot Cool Pure+ (JH01), and HushJet Cool Pure+ Formaldehyde / Ioniser+UV (MP01).
* Added placeholder for Dyson R1 Nurovi Dry and R2 Nurovi Wash+Dry (RB07).
* Experimental Dyson Spot+Scrub Ai mopping status and zone cleaning support. (#46)
* Air purifier fault codes are decoded and logged.
* Debug features to retrieve product list (`Scrape MQTT Topics`) and documented fault codes (`Scrape Fault Codes`) from the MyDyson API.
### Changed
* Improved retry behaviour for failed MyDyson API requests, including parsing Cloudflare RFC9457 structured error responses.
* Increased timeout waiting for an end-of clean map.
* Use device market to set MyDyson API country and locale.
* Changed default for `wildcardTopic` configuration option to `true` to match the documentation.
* Updated dependencies.
### Fixed
* Use selected robot vacuum power mode for non-zone cleans, rather than always using Auto.
* Retain the Service Area cluster's `Progress` after a clean finishes instead of clearing it immediately.
* Corrected handling of `SelectAreas` commands that either specify no or all areas.

## [v1.11.1] - 2026-09-14
### Added
* Added support for Dyson Hot+Cool HF1 (AM15).
### Changed
* Updated dependencies.

## [v1.11.0] - 2026-08-29
### Added
* Extra Dyson 360 Vis Nav fault codes.
* Experimental Dyson Spot+Scrub Ai support; excludes zone cleaning and wash/mop utilisation. (#46)
### Changed
* Updated dependencies.

## [v1.10.17] - 2026-07-16
### Fixed
* Compatibility with Matterbridge version 3.10.0.
### Changed
* Updated dependencies.

## [v1.10.16] - 2026-06-24
### Changed
* Include angles when enabling oscillation on devices that support it.
* Updated dependencies to latest versions.

## [v1.10.15] - 2026-06-17
### Fixed
* Corrected recovery after MQTT disconnection.
### Changed
* Updated dependencies to latest versions.

## [v1.10.14] - 2026-06-14
### Changed
* Dropped Node.js 20 support.
* Updated dependencies to latest versions.

## [v1.10.13] - 2026-06-14
### Fixed
* Avoid creating Thermostat endpoint for Composed Air Purifier devices without heating. (#35)

## [v1.10.12] - 2026-06-13
### Fixed
* Fixed control of air treatment machines. (#33)

## [v1.10.11] - 2026-06-13
### Changed
* Retry failures connecting to the MyDyson API (instead of just for HTTP status codes).
* Updated dependencies.

## [v1.10.10] - 2026-06-07
### Fixed
* Remove non-alphanumeric characters from the `deviceName` provided to Matterbridge to workaround matter.js restrictions. (#31)
* Compatibility with Matterbridge version 3.9.0.

## [v1.10.9] - 2026-06-05
### Changed
* Updated dependencies.

## [v1.10.8] - 2026-05-24
### Fixed
* Compatibility with Matterbridge version 3.8.0.
### Changed
* Updated dependencies.

## [v1.10.7] - 2026-05-15
### Changed
* Added Node.js 26 to supported versions.
* Updated dependencies.

## [v1.10.6] - 2026-05-12
### Changed
* Updated dependencies.

## [v1.10.5] - 2026-04-17
### Changed
* Updated dependencies.

## [v1.10.4] - 2026-04-05
### Added
* HJ10 HushJet Purifier Compact support.
### Changed
* Updated dependencies.

## [v1.10.3] - 2026-03-24
### Changed
* Updated dependencies.

## [v1.10.2] - 2026-03-18
### Fixed
* Compatibility with Matterbridge version 3.7.0.
### Changed
* Updated dependencies.

## [v1.10.1] - 2026-03-01
### Fixed
* Fan speed setting forced to `0` (instead of preserved) when fan switched off. (#26)

## [v1.10.0] - 2026-02-28
### Fixed
* Changes to air treatment machines are now serialised, with each waiting for a status update, to avoid rapid setting changes being dropped. (#26)

## [v1.9.3] - 2026-02-12
### Changed
* Compatibility with Matterbridge version 3.5.4.

## [v1.9.2] - 2026-02-10
### Changed
* Updated dependencies.

## [v1.9.1] - 2026-01-21
### Fixed
* Accept additional API capability and lack of local MQTT broker for the Dyson Solarcycle Morph desk light. (#19)
### Changed
* Updated dependencies.

## [v1.9.0] - 2026-01-20
### Fixed
* Compatibility with Matterbridge version 3.5.0.
### Changed
* Use new Matter 1.4.2 RVC Operational State error codes where more applicable.
* Updated dependencies.

## [v1.8.8] - 2026-01-13
### Fixed
* Support Dyson 360 Vis Nav persistent maps that have an offset.
### Changed
* Updated dependencies.

## [v1.8.7] - 2026-01-06
### Added
* Log messages at startup summarise the compatibility status of each enabled device. These include links for creating GitHub issues with some details prefilled.
* Device firmware versions are now retrieved from the MyDyson API.
### Fixed
* Ignore MQTT client errors after it has been stopped.
### Changed
* Updated dependencies.

## [v1.8.6] - 2026-01-05
### Fixed
* Accept additional changes to MQTT messages for Dyson 360 Vis Nav.

## [v1.8.5] - 2026-01-04
### Fixed
* Accept additional changes to MQTT messages for Dyson 360 Vis Nav.

## [v1.8.4] - 2026-01-04
### Fixed
* Accept additional changes to MQTT messages for Dyson 360 Vis Nav.

## [v1.8.3] - 2026-01-03
### Fixed
* Accept additional API capability and corrected MQTT root topic for the Spot+Scrub Ai. (#17)
### Changed
* Updated dependencies.

## [v1.8.2] - 2026-01-02
### Fixed
* Accept additional changes to MQTT messages for Dyson 360 Vis Nav.
### Changed
* Dyson 360 Vis Nav cleaned area maps now use the orientation selected in the MyDyson app.

## [v1.8.1] - 2026-01-01
### Fixed
* Support Dyson 360 Vis Nav cleaned area maps without an associated persistent map.
* Wait for cleaned area maps to be available at the end of a clean.

## [v1.8.0] - 2025-12-31
### Added
* Dyson 360 Eye and Dyson 360 Vis Nav robot vacuum cleaned area maps are retrieved from the MyDyson account and displayed in the log at the end of each clean. This requires `Remote Account` provisioning, and is controlled by the new `logMapStyle` configuration option.
### Removed
* Cleaned area maps in MQTT messages are no longer processed.
### Fixed
* Accept additional changes to MQTT messages for Dyson 360 Vis Nav.
### Changed
* Updated dependencies.

## [v1.7.0] - 2025-12-24
### Added
* Zone cleaning (Service Areas) implemented for Dyson 360 Vis Nav.
* Improved Apple Home compatibility for robot vacuum devices by only tagging each cleaning mode with a single ModeTag. This is controlled by the new `simpleModeTagsRvc` configuration option.
### Fixed
* Accept additional changes to MQTT messages for Dyson 360 Vis Nav.

## [v1.6.9] - 2025-12-18
### Fixed
* Accept additional changes to MQTT messages for Dyson 360 Vis Nav.
### Changed
* Updated dependencies.

## [v1.6.8] - 2025-12-14
### Fixed
* Accept `HELLO` MQTT messages from BP03.
### Changed
* Updated dependencies.

## [v1.6.7] - 2025-11-18
### Changed
* Restored "snackbar" messages for authentication progress.

## [v1.6.6] - 2025-11-17
### Changed
* Compatibility with Matterbridge version 3.4.0.
* Updated dependencies.

## [v1.6.5] - 2025-10-15
### Changed
* Updated dependencies.

## [v1.6.4] - 2025-10-13
### Fixed
* Accept additional changes to MQTT messages for Dyson 360 Vis Nav. (#16)

## [v1.6.3] - 2025-10-13
### Fixed
* Accept missing default power mode for Dyson 360 Vis Nav. (#16)

## [v1.6.2] - 2025-10-12
### Fixed
* Accept cleaning strategy and power mode for Dyson 360 Vis Nav. (#16)
* Accept product error codes from PH02. (#16)
* Accept carbon filter type from PH04. (#16)

## [v1.6.1] - 2025-10-12
### Fixed
* Accept additional firmware capabilities for Dyson 360 Vis Nav. (#16)
### Changed
* Updated dependencies.

## [v1.6.0] - 2025-10-08
### Changed
* Cope with devices that are unreachable during start-up by using cached device details (if available).
* No MQTT connection is attempted for devices disabled via `blackList` or `whiteList`.

## [v1.5.0] - 2025-10-04
### Changed
* Compatibility with Matterbridge version 3.4.0.
* Use Dyson's official Matter Vendor ID (`0x139E`).
* Updated dependencies.

## [v1.4.2] - 2025-09-29
### Fixed
* Accept `CURRENT-STATE` MQTT messages from Dyson 360 Heurist. (#13)
* Accept product error codes from HP04. (#13)

## [v1.4.1] - 2025-09-29
### Fixed
* Accept non-connected devices in MyDyson account. (#13)

## [v1.4.0] - 2025-09-29
### Fixed
* Accept additional firmware capabilities for Dyson 360 Heurist. (#11, #13)
### Changed
* Updated dependencies.

## [v1.3.3] - 2025-09-07
### Changed
* More robust robot vacuum map rendering.

## [v1.3.2] - 2025-09-07
### Fixed
* Accept `HELLO` MQTT messages from BP03.

## [v1.3.1] - 2025-09-06
### Added
* PH05 as additional model using MQTT topic 358K.
### Changed
* Improved logging of MQTT connection errors.
* Updated dependencies.

## [v1.3.0] - 2025-09-05
### Added
* Robot vacuum cleaned area maps are displayed in the log at the end of each clean. This is controlled by the new `logMapStyle` configuration option.

## [v1.2.1] - 2025-08-30
### Added
* MyDyson account API requests are now retried to cope with transient internal server errors.
* `Log MQTT Payloads as JSON` debug option captures full MQTT payloads in JSON format without truncation or duplicate suppression.

## [v1.2.0] - 2025-08-26
### Added
* Improved test coverage using MQTT payload logs to mock devices.
### Fixed
* Cope with absence of temperature and humidity sensors on TP11/PC1.
* Accept `LOCATION` MQTT messages from TP11/PC1.
* Accept previously unseen error codes (`02C3`, `12D2`, `12E1`, `26U1`, `31U2`, and `34U5`).
* Accept 350° oscillation range on TP04 and HP09.
* Accept new HEPA (`PHEP` on TP04) and carbon (`SCOF` on HP07, TP07, and TP09) filter types.

## [v1.1.4] - 2025-08-23
### Changed
* Updated dependencies.

## [v1.1.3] - 2025-08-02
### Changed
* Accept more MQTT payload variations.

## [v1.1.2] - 2025-08-01
### Added
* Added TP12 and PC2 to configuration schema.
### Changed
* Updated dependencies.

## [v1.1.1] - 2025-07-31
### Added
* TP12 and PC2 as additional models using MQTT topic 438K.
### Changed
* Updated dependencies.

## [v1.1.0] - 2025-07-27
### Added
* Dyson Cool CF1/AM12 support.
### Changed
* Updated dependencies.

## [v1.0.4] - 2025-07-20
### Changed
* Cope with missing `batteryChargeLevel` in Dyson 360 Eye MQTT messages.
* Updated dependencies.

## [v1.0.3] - 2025-07-09
### Changed
* Added new MQTT command parameters for Dyson 360 Eye.

## [v1.0.2] - 2025-07-09
### Changed
* Improved logging of aggregated errors or those indicating another error as their cause.
* Updated dependencies.

## [v1.0.1] - 2025-07-06
### Fixed
* Resolved problems with multiple robot vacuums in a single Matterbridge instance, caused by duplicate Matter.js enum values.

## [v1.0.0] - 2025-07-05
### Added
* Improved Apple Home compatibility for robot vacuum devices by using Matterbridge's `server` mode, which exposes each robot vacuum as a standalone Matter node instead of bridging them. This mode is enabled by default and requires robot vacuum devices to be re-paired with the Matter controller. It can be disabled by setting the `"enableServerRvc": false` configuration option. Requires Matterbridge version 3.1.1 or later.
### Fixed
* Corrected `ProductUrl` attribute values in the Bridged Device Basic Information cluster.
### Changed
* Updated dependencies.

## [v0.2.10] - 2025-06-28
### Added
* Added support for HP1/HP11.
### Changed
* Updated dependencies.

## [v0.2.9] - 2025-06-21
### Changed
* Added missing MQTT messages and values for BP03.
* Updated dependencies.

## [v0.2.8] - 2025-06-13
### Changed
* Workaround breaking changes in Matterbridge 3.0.6.
* Updated dependencies.

## [v0.2.7] - 2025-05-27
### Fixed
* Added missing MQTT state and fault values for TP09. (#1, #2)
* Corrected update of CO2 and Formaldehyde sensor readings. (#2)

## [v0.2.6] - 2025-05-31
### Added
* Added support for TP11/PC1.
### Changed
* Updated dependencies.

## [v0.2.5] - 2025-05-27
### Added
* Added missing MQTT state and fault values for TP04. (#1)

## [v0.2.4] - 2025-05-26
### Changed
* Revised README and package identifiers.

## [v0.2.3] - 2025-05-24
### Added
* Added missing MQTT status value.
### Changed
* Minor logging improvements.

## [v0.2.2] - 2025-05-23
### Added
* Support `MACHINE_OFF` robot vacuum state (sometimes reported by the AWS IoT MQTT broker).
* Use `GONE-AWAY` and `GOODBYE` messages as indications that the device is unreachable.
* Accept `HELLO` commands from robot vacuums.
### Fixed
* Reachability is indicated for air treatment machines. Previously it was only set for robot vacuums.
### Changed
* Update of multiple attributes in the same cluster are now sequenced to avoid transaction collisions.

## [v0.2.1] - 2025-05-22
### Fixed
* Avoid unnecessary attribute updates.

## [v0.2.0] - 2025-05-22
### Added
* MQTT credentials for each device can be obtained from the associated MyDyson account, minimising the required manual configuration.
* Connections can now be routed via the Dyson AWS IoT gateway. This allows use of devices and firmware versions that do not support local MQTT connections.
### Fixed
* Compatibility with Matterbridge version 3.0.3.
* Fan speed (`SpeedSetting` and `PercentSetting`) is set to `null` in `Auto` mode.
### Changed
* The configuration schema has been revised to support the MyDyson account and AWS IoT features. Previous configurations will need to be updated.
* Updated dependencies.

## [v0.1.1] - 2025-05-16
### Changed
* Improved configuration schema with enum to select `entityWhiteList`/`entityBlackList` values.

## [v0.1.0] - 2025-05-16
* Initial version.

---

Copyright © 2025-2026 Alexander Thoukydides

[Unreleased]:       https://github.com/thoukydides/matterbridge-dyson-robot/compare/v1.14.7...HEAD
[v1.14.7]:          https://github.com/thoukydides/matterbridge-dyson-robot/compare/v1.14.6...v1.14.7
[v1.14.6]:          https://github.com/thoukydides/matterbridge-dyson-robot/compare/v1.14.5...v1.14.6
[v1.14.5]:          https://github.com/thoukydides/matterbridge-dyson-robot/compare/v1.14.4...v1.14.5
[v1.14.4]:          https://github.com/thoukydides/matterbridge-dyson-robot/compare/v1.14.3...v1.14.4
[v1.14.3]:          https://github.com/thoukydides/matterbridge-dyson-robot/compare/v1.14.2...v1.14.3
[v1.14.2]:          https://github.com/thoukydides/matterbridge-dyson-robot/compare/v1.14.1...v1.14.2
[v1.14.1]:          https://github.com/thoukydides/matterbridge-dyson-robot/compare/v1.14.0...v1.14.1
[v1.14.0]:          https://github.com/thoukydides/matterbridge-dyson-robot/compare/v1.13.4...v1.14.0
[v1.13.4]:          https://github.com/thoukydides/matterbridge-dyson-robot/compare/v1.13.3...v1.13.4
[v1.13.3]:          https://github.com/thoukydides/matterbridge-dyson-robot/compare/v1.13.2...v1.13.3
[v1.13.2]:          https://github.com/thoukydides/matterbridge-dyson-robot/compare/v1.13.1...v1.13.2
[v1.13.1]:          https://github.com/thoukydides/matterbridge-dyson-robot/compare/v1.13.0...v1.13.1
[v1.13.0]:          https://github.com/thoukydides/matterbridge-dyson-robot/compare/v1.12.5...v1.13.0
[v1.12.5]:          https://github.com/thoukydides/matterbridge-dyson-robot/compare/v1.12.4...v1.12.5
[v1.12.4]:          https://github.com/thoukydides/matterbridge-dyson-robot/compare/v1.12.3...v1.12.4
[v1.12.3]:          https://github.com/thoukydides/matterbridge-dyson-robot/compare/v1.12.2...v1.12.3
[v1.12.2]:          https://github.com/thoukydides/matterbridge-dyson-robot/compare/v1.12.1...v1.12.2
[v1.12.1]:          https://github.com/thoukydides/matterbridge-dyson-robot/compare/v1.12.0...v1.12.1
[v1.12.0]:          https://github.com/thoukydides/matterbridge-dyson-robot/compare/v1.11.1...v1.12.0
[v1.11.1]:          https://github.com/thoukydides/matterbridge-dyson-robot/compare/v1.11.0...v1.11.1
[v1.11.0]:          https://github.com/thoukydides/matterbridge-dyson-robot/compare/v1.10.17...v1.11.0
[v1.10.17]:         https://github.com/thoukydides/matterbridge-dyson-robot/compare/v1.10.16...v1.10.17
[v1.10.16]:         https://github.com/thoukydides/matterbridge-dyson-robot/compare/v1.10.15...v1.10.16
[v1.10.15]:         https://github.com/thoukydides/matterbridge-dyson-robot/compare/v1.10.14...v1.10.15
[v1.10.14]:         https://github.com/thoukydides/matterbridge-dyson-robot/compare/v1.10.13...v1.10.14
[v1.10.13]:         https://github.com/thoukydides/matterbridge-dyson-robot/compare/v1.10.12...v1.10.13
[v1.10.12]:         https://github.com/thoukydides/matterbridge-dyson-robot/compare/v1.10.11...v1.10.12
[v1.10.11]:         https://github.com/thoukydides/matterbridge-dyson-robot/compare/v1.10.10...v1.10.11
[v1.10.10]:         https://github.com/thoukydides/matterbridge-dyson-robot/compare/v1.10.9...v1.10.10
[v1.10.9]:          https://github.com/thoukydides/matterbridge-dyson-robot/compare/v1.10.8...v1.10.9
[v1.10.8]:          https://github.com/thoukydides/matterbridge-dyson-robot/compare/v1.10.7...v1.10.8
[v1.10.7]:          https://github.com/thoukydides/matterbridge-dyson-robot/compare/v1.10.6...v1.10.7
[v1.10.6]:          https://github.com/thoukydides/matterbridge-dyson-robot/compare/v1.10.5...v1.10.6
[v1.10.5]:          https://github.com/thoukydides/matterbridge-dyson-robot/compare/v1.10.4...v1.10.5
[v1.10.4]:          https://github.com/thoukydides/matterbridge-dyson-robot/compare/v1.10.3...v1.10.4
[v1.10.3]:          https://github.com/thoukydides/matterbridge-dyson-robot/compare/v1.10.2...v1.10.3
[v1.10.2]:          https://github.com/thoukydides/matterbridge-dyson-robot/compare/v1.10.1...v1.10.2
[v1.10.1]:          https://github.com/thoukydides/matterbridge-dyson-robot/compare/v1.10.0...v1.10.1
[v1.10.0]:          https://github.com/thoukydides/matterbridge-dyson-robot/compare/v1.9.3...v1.10.0
[v1.9.3]:           https://github.com/thoukydides/matterbridge-dyson-robot/compare/v1.9.2...v1.9.3
[v1.9.2]:           https://github.com/thoukydides/matterbridge-dyson-robot/compare/v1.9.1...v1.9.2
[v1.9.1]:           https://github.com/thoukydides/matterbridge-dyson-robot/compare/v1.9.0...v1.9.1
[v1.9.0]:           https://github.com/thoukydides/matterbridge-dyson-robot/compare/v1.8.8...v1.9.0
[v1.8.8]:           https://github.com/thoukydides/matterbridge-dyson-robot/compare/v1.8.7...v1.8.8
[v1.8.7]:           https://github.com/thoukydides/matterbridge-dyson-robot/compare/v1.8.6...v1.8.7
[v1.8.6]:           https://github.com/thoukydides/matterbridge-dyson-robot/compare/v1.8.5...v1.8.6
[v1.8.5]:           https://github.com/thoukydides/matterbridge-dyson-robot/compare/v1.8.4...v1.8.5
[v1.8.4]:           https://github.com/thoukydides/matterbridge-dyson-robot/compare/v1.8.3...v1.8.4
[v1.8.3]:           https://github.com/thoukydides/matterbridge-dyson-robot/compare/v1.8.2...v1.8.3
[v1.8.2]:           https://github.com/thoukydides/matterbridge-dyson-robot/compare/v1.8.1...v1.8.2
[v1.8.1]:           https://github.com/thoukydides/matterbridge-dyson-robot/compare/v1.8.0...v1.8.1
[v1.8.0]:           https://github.com/thoukydides/matterbridge-dyson-robot/compare/v1.7.0...v1.8.0
[v1.7.0]:           https://github.com/thoukydides/matterbridge-dyson-robot/compare/v1.6.9...v1.7.0
[v1.6.9]:           https://github.com/thoukydides/matterbridge-dyson-robot/compare/v1.6.8...v1.6.9
[v1.6.8]:           https://github.com/thoukydides/matterbridge-dyson-robot/compare/v1.6.7...v1.6.8
[v1.6.7]:           https://github.com/thoukydides/matterbridge-dyson-robot/compare/v1.6.6...v1.6.7
[v1.6.6]:           https://github.com/thoukydides/matterbridge-dyson-robot/compare/v1.6.5...v1.6.6
[v1.6.5]:           https://github.com/thoukydides/matterbridge-dyson-robot/compare/v1.6.4...v1.6.5
[v1.6.4]:           https://github.com/thoukydides/matterbridge-dyson-robot/compare/v1.6.3...v1.6.4
[v1.6.3]:           https://github.com/thoukydides/matterbridge-dyson-robot/compare/v1.6.2...v1.6.3
[v1.6.2]:           https://github.com/thoukydides/matterbridge-dyson-robot/compare/v1.6.1...v1.6.2
[v1.6.1]:           https://github.com/thoukydides/matterbridge-dyson-robot/compare/v1.6.0...v1.6.1
[v1.6.0]:           https://github.com/thoukydides/matterbridge-dyson-robot/compare/v1.5.0...v1.6.0
[v1.5.0]:           https://github.com/thoukydides/matterbridge-dyson-robot/compare/v1.4.2...v1.5.0
[v1.4.2]:           https://github.com/thoukydides/matterbridge-dyson-robot/compare/v1.4.1...v1.4.2
[v1.4.1]:           https://github.com/thoukydides/matterbridge-dyson-robot/compare/v1.4.0...v1.4.1
[v1.4.0]:           https://github.com/thoukydides/matterbridge-dyson-robot/compare/v1.3.3...v1.4.0
[v1.3.3]:           https://github.com/thoukydides/matterbridge-dyson-robot/compare/v1.3.2...v1.3.3
[v1.3.2]:           https://github.com/thoukydides/matterbridge-dyson-robot/compare/v1.3.1...v1.3.2
[v1.3.1]:           https://github.com/thoukydides/matterbridge-dyson-robot/compare/v1.3.0...v1.3.1
[v1.3.0]:           https://github.com/thoukydides/matterbridge-dyson-robot/compare/v1.2.1...v1.3.0
[v1.2.1]:           https://github.com/thoukydides/matterbridge-dyson-robot/compare/v1.2.0...v1.2.1
[v1.2.0]:           https://github.com/thoukydides/matterbridge-dyson-robot/compare/v1.1.4...v1.2.0
[v1.1.4]:           https://github.com/thoukydides/matterbridge-dyson-robot/compare/v1.1.3...v1.1.4
[v1.1.3]:           https://github.com/thoukydides/matterbridge-dyson-robot/compare/v1.1.2...v1.1.3
[v1.1.2]:           https://github.com/thoukydides/matterbridge-dyson-robot/compare/v1.1.1...v1.1.2
[v1.1.1]:           https://github.com/thoukydides/matterbridge-dyson-robot/compare/v1.1.0...v1.1.1
[v1.1.0]:           https://github.com/thoukydides/matterbridge-dyson-robot/compare/v1.0.4...v1.1.0
[v1.0.4]:           https://github.com/thoukydides/matterbridge-dyson-robot/compare/v1.0.3...v1.0.4
[v1.0.3]:           https://github.com/thoukydides/matterbridge-dyson-robot/compare/v1.0.2...v1.0.3
[v1.0.2]:           https://github.com/thoukydides/matterbridge-dyson-robot/compare/v1.0.1...v1.0.2
[v1.0.1]:           https://github.com/thoukydides/matterbridge-dyson-robot/compare/v1.0.0...v1.0.1
[v1.0.0]:           https://github.com/thoukydides/matterbridge-dyson-robot/compare/v0.2.10...v1.0.0
[v0.2.10]:          https://github.com/thoukydides/matterbridge-dyson-robot/compare/v0.2.9...v0.2.10
[v0.2.9]:           https://github.com/thoukydides/matterbridge-dyson-robot/compare/v0.2.8...v0.2.9
[v0.2.8]:           https://github.com/thoukydides/matterbridge-dyson-robot/compare/v0.2.7...v0.2.8
[v0.2.7]:           https://github.com/thoukydides/matterbridge-dyson-robot/compare/v0.2.6...v0.2.7
[v0.2.6]:           https://github.com/thoukydides/matterbridge-dyson-robot/compare/v0.2.5...v0.2.6
[v0.2.5]:           https://github.com/thoukydides/matterbridge-dyson-robot/compare/v0.2.4...v0.2.5
[v0.2.4]:           https://github.com/thoukydides/matterbridge-dyson-robot/compare/v0.2.3...v0.2.4
[v0.2.3]:           https://github.com/thoukydides/matterbridge-dyson-robot/compare/v0.2.2...v0.2.3
[v0.2.2]:           https://github.com/thoukydides/matterbridge-dyson-robot/compare/v0.2.1...v0.2.2
[v0.2.1]:           https://github.com/thoukydides/matterbridge-dyson-robot/compare/v0.2.0...v0.2.1
[v0.2.0]:           https://github.com/thoukydides/matterbridge-dyson-robot/compare/v0.1.1...v0.2.0
[v0.1.1]:           https://github.com/thoukydides/matterbridge-dyson-robot/compare/v0.1.0...v0.1.1
[v0.1.0]:           https://github.com/thoukydides/matterbridge-dyson-robot/releases/tag/v0.1.0
