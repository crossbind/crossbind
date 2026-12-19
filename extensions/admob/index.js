import mobile from '@crossbind/core-mobile';

export default function admob({ iosAppId, androidAppId } = {}) {
    return mobile(import.meta.dirname, 'admob', {
        product: { url: 'https://github.com/googleads/swift-package-manager-google-mobile-ads.git', version: '13.13.0', product: 'GoogleMobileAds' },
        className: 'AdMob',
        maven: ['com.google.android.gms:play-services-ads:25.5.0'],
        check(platform) {
            const id = platform === 'ios' ? iosAppId : androidAppId;
            if (!/^ca-app-pub-\d{16}~\d{10}$/.test(id)) throw new Error(`admob requires a valid ${platform}AppId`);
        },
        ios: iosAppId ? { plist: { GADApplicationIdentifier: iosAppId } } : {},
        android: androidAppId ? { manifest: 'native/AndroidManifest.xml', strings: { crossbind_admob_id: androidAppId } } : {},
    });
}
