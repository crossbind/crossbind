import { method } from '@crossbind/core-mobile/page';

export const initialize = method('intercom.initialize', { apiKey: 'string', appId: 'string' });
export const login = method('intercom.login', { userId: 'string', jwt: 'string' });
export const loginGuest = method('intercom.loginGuest');
export const present = method('intercom.present');
export const logout = method('intercom.logout');
