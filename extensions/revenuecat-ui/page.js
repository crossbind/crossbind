import { method } from '@crossbind/core-mobile/page';

export const presentPaywall = method('revenuecat-ui.presentPaywall');
export const presentCustomerCenter = method('revenuecat-ui.presentCustomerCenter');

export { configure, onCustomerInfoChanged } from '@crossbind/extension-revenuecat/page';
