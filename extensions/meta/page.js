import { method } from '@crossbind/core-mobile/page';

export const initialize = method('meta.initialize', { appId: 'string', clientToken: 'string' });
export const logEvent = method('meta.logEvent', { name: 'string', params: 'params?' });
export const flush = method('meta.flush');
