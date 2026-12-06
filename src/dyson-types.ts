// Matterbridge plugin for Dyson robot vacuum and air treatment devices
// Copyright © 2025-2026 Alexander Thoukydides

// Common base for all Dyson MQTT payloads
export interface DysonMsg {
    msg:                    string;
    time?:                  string; // e.g. '2025-04-28T12:33:27.003Z'
}

// Extra fields in commands
export interface DysonMsgCommand extends DysonMsg {
    'mode-reason'?:         DysonModeReason;
    // Extra fields sometimes included with Spot+Scrub Ai and later
    f?:                     string; // MQTT root topic
    g?:                     string; // Serial number
    h?:                     string; // MQTT command topic
}

// Messages encoded using RFC8949 Concise Binary Object Representation (CBOR)
export interface DysonMsgCBOR { // Does NOT extend DysonMsg
    time:                   string;
    bin:                    string; // base64 encoded
}

// Dyson mode reason
export enum DysonModeReason {
    Unknown                 = '',
    LocalApp                = 'LAPP',
    LocalSchedule           = 'LSCH',
    RemoteApp               = 'RAPP',
    Preconditioning         = 'PRC',
    PhysicalUserInteraction = 'PUI',
    SiriShortcuts           = 'SIRI',
    None                    = 'NONE'
}

// Dyson app platform
export enum DysonAppPlatform {
    iOS                     = 'ios',
    Android                 = 'Android'
}

// Dyson account registration status
export enum DysonAccountStatus {
    Active                  = 'ACTIVE',
    NeedsActivation         = 'NEEDS_ACTIVATION',
    Unregistered            = 'UNREGISTERED'
};

// Dyson device registration status
export enum DysonOwnershipStatus {
    AnotherAccount          = 'REGISTERED_TO_ANOTHER_ACCOUNT',
    Registered              = 'REGISTERED_TO_THIS_ACCOUNT',
    Unregistered            = 'DEVICE_UNREGISTERED'
}

// Country codes (as returned by GET /v1/supportedmarket)
// (Subset of ISO 3166-1)
export type DysonCountryCode =
    'AE' | 'AT' | 'AU' | 'BA' | 'BE' | 'BG' | 'BH' | 'BR' | 'CA' | 'CH' | 'CL'
  | 'CN' | 'CO' | 'CY' | 'CZ' | 'DE' | 'DK' | 'DZ' | 'EE' | 'EG' | 'ES' | 'FI'
  | 'FR' | 'GB' | 'GE' | 'GR' | 'HK' | 'HR' | 'HU' | 'ID' | 'IE' | 'IL' | 'IN'
  | 'IT' | 'JP' | 'KR' | 'KW' | 'KZ' | 'LB' | 'LT' | 'LV' | 'MA' | 'MT' | 'MX'
  | 'MY' | 'NL' | 'NO' | 'NZ' | 'OM' | 'PE' | 'PH' | 'PL' | 'PT' | 'QA' | 'RO'
  | 'RS' | 'RU' | 'SA' | 'SE' | 'SG' | 'SI' | 'SK' | 'TH' | 'TN' | 'TR' | 'TW'
  | 'US' | 'VN' | 'ZA';

// Country codes associated with Dyson products
export type DysonCountryCodeExceptionallyReserved =
    // (ISO 3166-1 also reserves: AC CP CQ DG EA EZ FX IC SU TA UN)
    'EU'        // European Union
  | 'UK';       // United Kingdom
export type DysonCountryCodeMisused =
    'AZ'        // Should be Azerbaijan, but appears to be used for APAC/Oceania
  | 'ZH-CN'     // China
  | 'ZH-TW';    // Taiwan
export type DysonCountryCodeUserAssigned =
    // (only XB XC XD XE XF XG XH XJ XK XX currently used)
    'AA' | 'QM' | 'QN' | 'QO' | 'QP' | 'QQ' | 'QR' | 'QS' | 'QT' | 'QU' | 'QV'
  | 'QW' | 'QX' | 'QY' | 'QZ' | 'XA' | 'XB' | 'XC' | 'XD' | 'XE' | 'XF' | 'XG'
  | 'XH' | 'XI' | 'XJ' | 'XK' | 'XL' | 'XM' | 'XN' | 'XO' | 'XP' | 'XQ' | 'XR'
  | 'XS' | 'XT' | 'XU' | 'XV' | 'XW' | 'XX' | 'XY' | 'XZ' | 'ZZ';
export type DysonProductCountryCode =
    DysonCountryCode
  | DysonCountryCodeExceptionallyReserved
  | DysonCountryCodeMisused
  | DysonCountryCodeUserAssigned;