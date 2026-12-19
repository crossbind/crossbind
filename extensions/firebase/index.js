import mobile from '@crossbind/core-mobile';

export default function firebase() {
    return mobile(import.meta.dirname, 'firebase', {
        product: { url: 'https://github.com/firebase/firebase-ios-sdk.git', version: '12.19.3', product: 'FirebaseCore' },
        className: 'Firebase',
        maven: ['com.google.firebase:firebase-common:22.2.1'],
    });
}
