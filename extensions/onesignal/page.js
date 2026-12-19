import { method } from '@crossbind/core-mobile/page';

export const initialize = method('onesignal.initialize', { appId: 'string' });
export const requestPermission = method('onesignal.requestPermission');
export const login = method('onesignal.login', { externalId: 'string' });
export const logout = method('onesignal.logout');
