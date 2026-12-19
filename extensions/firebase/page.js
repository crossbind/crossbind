import { method } from '@crossbind/core-mobile/page';

export const initialize = method('firebase.initialize', { appId: 'string', apiKey: 'string', projectId: 'string', senderId: 'string' });
export const isInitialized = method('firebase.isInitialized');
