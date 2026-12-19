import mobile from '@crossbind/core-mobile';
import revenuecat from '@crossbind/extension-revenuecat';

export default function revenuecatUi() {
    return mobile(import.meta.dirname, 'revenuecat-ui', {
        product: { url: 'https://github.com/RevenueCat/purchases-ios.git', version: '5.109.0', product: 'RevenueCatUI' },
        className: 'RevenueCatUI',
        maven: ['com.revenuecat.purchases:purchases-ui:11.9.0', 'androidx.activity:activity:1.13.0'],
        brings: [revenuecat()],
        android: { manifest: 'native/AndroidManifest.xml' },
    });
}
