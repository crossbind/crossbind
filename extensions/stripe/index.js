import mobile from '@crossbind/core-mobile';

export default function stripe() {
    return mobile(import.meta.dirname, 'stripe', {
        product: { url: 'https://github.com/stripe/stripe-ios.git', version: '26.16.1', product: 'StripePaymentSheet' },
        className: 'Stripe',
        maven: ['com.stripe:paymentsheet:23.26.0', 'androidx.activity:activity:1.13.0'],
        android: { manifest: 'native/AndroidManifest.xml' },
    });
}
