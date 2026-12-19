import mobile from '@crossbind/core-mobile';
import firebase from '@crossbind/extension-firebase';

export default function firebaseFunctions() {
    return mobile(import.meta.dirname, 'firebase-functions', {
        product: { url: 'https://github.com/firebase/firebase-ios-sdk.git', version: '12.19.3', product: 'FirebaseFunctions' },
        className: 'FirebaseFunctions',
        maven: ['com.google.firebase:firebase-functions:23.0.1'],
        brings: [firebase()],
    });
}
