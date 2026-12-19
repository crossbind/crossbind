import mobile from '@crossbind/core-mobile';
import firebase from '@crossbind/extension-firebase';

export default function firebasePerformance() {
    return mobile(import.meta.dirname, 'firebase-performance', {
        product: { url: 'https://github.com/firebase/firebase-ios-sdk.git', version: '12.19.3', product: 'FirebasePerformance' },
        className: 'FirebasePerformance',
        maven: ['com.google.firebase:firebase-perf:23.0.2'],
        brings: [firebase()],
    });
}
