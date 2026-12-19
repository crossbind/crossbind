import mobile from '@crossbind/core-mobile';
import firebase from '@crossbind/extension-firebase';

export default function firebaseAnalytics() {
    return mobile(import.meta.dirname, 'firebase-analytics', {
        product: { url: 'https://github.com/firebase/firebase-ios-sdk.git', version: '12.19.3', product: 'FirebaseAnalytics' },
        className: 'FirebaseAnalytics',
        maven: ['com.google.firebase:firebase-analytics:23.2.0'],
        brings: [firebase()],
    });
}
