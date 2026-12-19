import mobile from '@crossbind/core-mobile';
import firebase from '@crossbind/extension-firebase';

export default function firebaseFirestore() {
    return mobile(import.meta.dirname, 'firebase-firestore', {
        product: { url: 'https://github.com/firebase/firebase-ios-sdk.git', version: '12.19.3', product: 'FirebaseFirestore' },
        className: 'FirebaseFirestore',
        maven: ['com.google.firebase:firebase-firestore:27.3.0'],
        brings: [firebase()],
    });
}
