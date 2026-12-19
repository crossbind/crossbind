import mobile from '@crossbind/core-mobile';
import firebase from '@crossbind/extension-firebase';

export default function firebaseAppCheck({ environment = 'development' } = {}) {
    return mobile(import.meta.dirname, 'firebase-app-check', {
        product: { url: 'https://github.com/firebase/firebase-ios-sdk.git', version: '12.19.3', product: 'FirebaseAppCheck' },
        className: 'FirebaseAppCheck',
        maven: ['com.google.firebase:firebase-appcheck-playintegrity:20.1.1'],
        brings: [firebase()],
        ios: { entitlements: { 'com.apple.developer.devicecheck.appattest-environment': environment } },
        check(platform) {
            if (platform === 'ios' && !['development', 'production'].includes(environment)) throw new Error('Invalid App Attest environment');
        },
    });
}
