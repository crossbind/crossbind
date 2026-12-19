import { method } from '@crossbind/core-mobile/page';

export const configure = method('adapty.configure', { apiKey: 'string', appUserId: 'string?' });
export const getProducts = method('adapty.getProducts', { placementId: 'string' });
export const purchase = method('adapty.purchase', { placementId: 'string', productId: 'string' });
export const getProfile = method('adapty.getProfile');
export const restorePurchases = method('adapty.restorePurchases');
