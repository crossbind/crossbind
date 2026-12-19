import mobile from '@crossbind/core-mobile';
import firebase from '@crossbind/extension-firebase';

export default function firebaseAuth() {
    return mobile(import.meta.dirname, 'firebase-auth', {
        product: { url: 'https://github.com/firebase/firebase-ios-sdk.git', version: '12.19.3', product: 'FirebaseAuth' },
        className: 'FirebaseAuth',
        maven: ['com.google.firebase:firebase-auth:24.2.0'],
        brings: [firebase()],
    });
}
