import { method } from '@crossbind/core-mobile/page';

export const requestConsent = method('google-ump.requestConsent', { underAgeOfConsent: 'boolean' });
export const getStatus = method('google-ump.getStatus');
export const showPrivacyOptions = method('google-ump.showPrivacyOptions');
