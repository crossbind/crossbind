import mobile from '@crossbind/core-mobile';
import firebase from '@crossbind/extension-firebase';

export default function firebaseRemoteConfig() {
    return mobile(import.meta.dirname, 'firebase-remote-config', {
        product: { url: 'https://github.com/firebase/firebase-ios-sdk.git', version: '12.19.3', product: 'FirebaseRemoteConfig' },
        className: 'FirebaseRemoteConfig',
        maven: ['com.google.firebase:firebase-config:23.1.0'],
        brings: [firebase()],
    });
}
