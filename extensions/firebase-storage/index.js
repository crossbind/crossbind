import mobile from '@crossbind/core-mobile';
import firebase from '@crossbind/extension-firebase';

export default function firebaseStorage() {
    return mobile(import.meta.dirname, 'firebase-storage', {
        product: { url: 'https://github.com/firebase/firebase-ios-sdk.git', version: '12.19.3', product: 'FirebaseStorage' },
        className: 'FirebaseStorage',
        maven: ['com.google.firebase:firebase-storage:23.0.1'],
        brings: [firebase()],
    });
}
