import { listener, method } from '@crossbind/core-mobile/page';

export const requestPermission = method('firebase-messaging.requestPermission');
export const getToken = method('firebase-messaging.getToken');
export const subscribe = method('firebase-messaging.subscribe', { topic: 'string' });
export const unsubscribe = method('firebase-messaging.unsubscribe', { topic: 'string' });

export { initialize, isInitialized } from '@crossbind/extension-firebase/page';

export const onMessage = listener('firebase-messaging.onMessage');
export const onNotificationOpened = listener('firebase-messaging.onNotificationOpened');
export const onTokenRefresh = listener('firebase-messaging.onTokenRefresh');
