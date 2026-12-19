import { method } from '@crossbind/core-mobile/page';

export const logEvent = method('firebase-analytics.logEvent', { name: 'string', params: 'params?' });
export const setUserId = method('firebase-analytics.setUserId', { userId: 'string' });
export const setEnabled = method('firebase-analytics.setEnabled', { enabled: 'boolean' });

export { initialize, isInitialized } from '@crossbind/extension-firebase/page';
