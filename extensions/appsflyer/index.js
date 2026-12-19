import mobile from '@crossbind/core-mobile';

export default function appsflyer() {
    return mobile(import.meta.dirname, 'appsflyer', {
        product: { url: 'https://github.com/AppsFlyerSDK/AppsFlyerFramework.git', version: '6.17.7', product: 'AppsFlyerLib' },
        className: 'AppsFlyer',
        maven: ['com.appsflyer:af-android-sdk:6.18.3'],
    });
}
