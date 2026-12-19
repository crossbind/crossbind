import { method } from '@crossbind/core-mobile/page';

export const isAvailable = method('biometrics.isAvailable');
export const authenticate = method('biometrics.authenticate', { reason: 'string' });
