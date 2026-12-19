import { method } from '@crossbind/core-mobile/page';

export const initialize = method('stripe.initialize', { publishableKey: 'string' });
export const presentPaymentSheet = method('stripe.presentPaymentSheet', { clientSecret: 'string', merchantName: 'string' });
