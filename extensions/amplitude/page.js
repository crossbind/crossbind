import { method } from '@crossbind/core-mobile/page';

export const initialize = method('amplitude.initialize', { apiKey: 'string' });
export const identify = method('amplitude.identify', { userId: 'string' });
export const track = method('amplitude.track', { name: 'string', params: 'params?' });
export const reset = method('amplitude.reset');
export const flush = method('amplitude.flush');
