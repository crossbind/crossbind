export interface ConsentStatus { canRequestAds: boolean; privacyOptionsRequired: boolean }

export function requestConsent(options: { underAgeOfConsent: boolean }): Promise<ConsentStatus>;
export function getStatus(): Promise<ConsentStatus>;
export function showPrivacyOptions(): Promise<ConsentStatus>;
