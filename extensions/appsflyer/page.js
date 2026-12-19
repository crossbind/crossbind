import { method } from '@crossbind/core-mobile/page';

export const start = method('appsflyer.start', { devKey: 'string', appleAppId: 'string?' });
export const logEvent = method('appsflyer.logEvent', { name: 'string', params: 'params?' });
export const setCustomerUserId = method('appsflyer.setCustomerUserId', { userId: 'string' });
