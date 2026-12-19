import { method } from '@crossbind/core-mobile/page';

export const initialize = method('sentry.initialize', { dsn: 'string' });
export const captureMessage = method('sentry.captureMessage', { message: 'string' });
export const captureException = method('sentry.captureException', { message: 'string' });
