import { method } from '@crossbind/core-mobile/page';

export const initialize = method('adjust.initialize', { appToken: 'string', sandbox: 'boolean' });
export const trackEvent = method('adjust.trackEvent', { eventToken: 'string' });
export const setEnabled = method('adjust.setEnabled', { enabled: 'boolean' });
