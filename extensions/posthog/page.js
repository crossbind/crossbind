import { method } from '@crossbind/core-mobile/page';

export const initialize = method('posthog.initialize', { token: 'string', host: 'https?' });
export const identify = method('posthog.identify', { userId: 'string' });
export const capture = method('posthog.capture', { name: 'string', params: 'params?' });
export const reset = method('posthog.reset');
export const flush = method('posthog.flush');
