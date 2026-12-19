import { method } from '@crossbind/core-mobile/page';

export const initialize = method('branch.initialize', { key: 'string' });
export const handleUrl = method('branch.handleUrl', { url: 'string' });
export const setIdentity = method('branch.setIdentity', { userId: 'string' });
export const logout = method('branch.logout');
