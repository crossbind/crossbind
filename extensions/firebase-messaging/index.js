import mobile from '@crossbind/core-mobile';
import firebase from '@crossbind/extension-firebase';

export default function firebaseMessaging({ environment = 'development' } = {}) {
    return mobile(import.meta.dirname, 'firebase-messaging', {
        product: { url: 'https://github.com/firebase/firebase-ios-sdk.git', version: '12.19.3', product: 'FirebaseMessaging' },
        className: 'FirebaseMessaging',
        maven: ['com.google.firebase:firebase-messaging:25.1.3'],
        brings: [firebase()],
        ios: { entitlements: { 'aps-environment': environment } },
        android: { manifest: 'native/AndroidManifest.xml', permissions: ['android.permission.POST_NOTIFICATIONS'] },
    });
}
