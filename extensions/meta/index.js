import mobile from '@crossbind/core-mobile';

export default function meta() {
    return mobile(import.meta.dirname, 'meta', {
        product: { url: 'https://github.com/facebook/facebook-ios-sdk.git', version: '19.0.1', product: 'FacebookCore' },
        className: 'Meta',
        maven: ['com.facebook.android:facebook-core:19.0.1'],
        android: { manifest: 'native/AndroidManifest.xml' },
        ios: { plist: { FacebookAutoLogAppEventsEnabled: false, FacebookAdvertiserIDCollectionEnabled: false } },
    });
}
