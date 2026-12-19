import { method } from '@crossbind/core-mobile/page';

export const requestPermission = method('local-notifications.requestPermission');
export const schedule = method('local-notifications.schedule', { id: 'string', title: 'string', body: 'string', at: 'timestamp' });
export const cancel = method('local-notifications.cancel', { id: 'string' });
