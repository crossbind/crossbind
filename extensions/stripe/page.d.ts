export type PaymentResult = 'completed' | 'canceled';

export function initialize(options: { publishableKey: string }): Promise<void>;
export function presentPaymentSheet(options: { clientSecret: string; merchantName: string }): Promise<PaymentResult>;
