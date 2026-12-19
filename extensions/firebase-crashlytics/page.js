import { method } from '@crossbind/core-mobile/page';

export const log = method('firebase-crashlytics.log', { message: 'string' });
export const recordError = method('firebase-crashlytics.recordError', { message: 'string' });
export const setUserId = method('firebase-crashlytics.setUserId', { userId: 'string' });
export const setEnabled = method('firebase-crashlytics.setEnabled', { enabled: 'boolean' });

export { initialize, isInitialized } from '@crossbind/extension-firebase/page';
