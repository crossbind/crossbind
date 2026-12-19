import { method } from '@crossbind/core-mobile/page';

export const initialize = method('mixpanel.initialize', { token: 'string' });
export const identify = method('mixpanel.identify', { userId: 'string' });
export const track = method('mixpanel.track', { name: 'string', params: 'params?' });
export const reset = method('mixpanel.reset');
export const flush = method('mixpanel.flush');
