import mobile from '@crossbind/core-mobile';

export default function googleUmp({ iosAppId, androidAppId, useAdMob = false } = {}) {
    return mobile(import.meta.dirname, 'google-ump', {
        product: { url: 'https://github.com/googleads/swift-package-manager-google-user-messaging-platform.git', version: '3.1.0', product: 'GoogleUserMessagingPlatform' },
        className: 'GoogleUMP',
        maven: ['com.google.android.ump:user-messaging-platform:4.0.0'],
        check(platform) {
            if (useAdMob) return;
            const id = platform === 'ios' ? iosAppId : androidAppId;
            if (!/^ca-app-pub-\d{16}~\d{10}$/.test(id)) throw new Error('google-ump requires a valid app ID or useAdMob with the AdMob extension');
        },
        ios: !useAdMob && iosAppId ? { plist: { GADApplicationIdentifier: iosAppId } } : {},
        android: !useAdMob && androidAppId ? { manifest: 'native/AndroidManifest.xml', strings: { crossbind_admob_id: androidAppId } } : {},
    });
}
