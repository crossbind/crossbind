import { method } from '@crossbind/core-mobile/page';

export const fetchAndActivate = method('firebase-remote-config.fetchAndActivate');
export const getString = method('firebase-remote-config.getString', { key: 'string' });
export const getBoolean = method('firebase-remote-config.getBoolean', { key: 'string' });
export const getNumber = method('firebase-remote-config.getNumber', { key: 'string' });

export { initialize, isInitialized } from '@crossbind/extension-firebase/page';
