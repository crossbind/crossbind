import { listener, method } from '@crossbind/core-mobile/page';

export const configure = method('revenuecat.configure', { apiKey: 'string', appUserId: 'string?' });
export const getOfferings = method('revenuecat.getOfferings');
export const getCustomerInfo = method('revenuecat.getCustomerInfo');
export const purchase = method('revenuecat.purchase', { packageId: 'string' });
export const restorePurchases = method('revenuecat.restorePurchases');
export const logIn = method('revenuecat.logIn', { appUserId: 'string' });
export const logOut = method('revenuecat.logOut');

export const onCustomerInfoChanged = listener('revenuecat.onCustomerInfoChanged');
