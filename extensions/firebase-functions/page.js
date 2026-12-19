import { method } from '@crossbind/core-mobile/page';

export const call = method('firebase-functions.call', { name: 'function', region: 'region?', data: 'object?' });

export { initialize, isInitialized } from '@crossbind/extension-firebase/page';
