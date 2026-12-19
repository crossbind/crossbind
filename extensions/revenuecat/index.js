import mobile from '@crossbind/core-mobile';

export default function revenuecat() {
    return mobile(import.meta.dirname, 'revenuecat', {
        product: { url: 'https://github.com/RevenueCat/purchases-ios.git', version: '5.109.0', product: 'RevenueCat' },
        className: 'RevenueCat',
        maven: ['com.revenuecat.purchases:purchases:11.9.0', 'org.jetbrains.kotlinx:kotlinx-coroutines-android:1.10.2'],
    });
}
