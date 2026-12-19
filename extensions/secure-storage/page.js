import { method } from '@crossbind/core-mobile/page';

export const setItem = method('secure-storage.setItem', { key: 'string', value: 'text' });
export const getItem = method('secure-storage.getItem', { key: 'string' });
export const removeItem = method('secure-storage.removeItem', { key: 'string' });
