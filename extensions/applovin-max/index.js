import mobile from '@crossbind/core-mobile';

export default function applovinMax() {
    return mobile(import.meta.dirname, 'applovin-max', {
        product: { url: 'https://github.com/AppLovin/AppLovin-MAX-Swift-Package.git', version: '13.7.1', product: 'AppLovinSDK' },
        className: 'AppLovinMax',
        maven: ['com.applovin:applovin-sdk:13.7.1'],
    });
}
