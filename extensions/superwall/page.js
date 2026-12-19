import { method } from '@crossbind/core-mobile/page';

export const configure = method('superwall.configure', { apiKey: 'string' });
export const identify = method('superwall.identify', { userId: 'string' });
export const register = method('superwall.register', { placement: 'string' });
export const reset = method('superwall.reset');
