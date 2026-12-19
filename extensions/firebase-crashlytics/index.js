import { randomUUID } from 'node:crypto';
import mobile from '@crossbind/core-mobile';
import firebase from '@crossbind/extension-firebase';

export default function firebaseCrashlytics({ androidBuildId = randomUUID().replaceAll('-', '') } = {}) {
    return mobile(import.meta.dirname, 'firebase-crashlytics', {
        product: { url: 'https://github.com/firebase/firebase-ios-sdk.git', version: '12.19.3', product: 'FirebaseCrashlytics' },
        className: 'FirebaseCrashlytics',
        maven: ['com.google.firebase:firebase-crashlytics:20.1.1'],
        brings: [firebase()],
        android: { strings: { 'com.google.firebase.crashlytics.mapping_file_id': androidBuildId } },
    });
}
