import { method } from '@crossbind/core-mobile/page';

export const initialize = method('firebase-app-check.initialize', { appId: 'string', apiKey: 'string', projectId: 'string', senderId: 'string' });
export const getToken = method('firebase-app-check.getToken', { forceRefresh: 'boolean?' });
