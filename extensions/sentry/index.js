import mobile from '@crossbind/core-mobile';

export default function sentry() {
    return mobile(import.meta.dirname, 'sentry', {
        product: { url: 'https://github.com/getsentry/sentry-cocoa.git', version: '9.37.0', product: 'Sentry' },
        className: 'Sentry',
        android: { manifest: 'native/AndroidManifest.xml' },
        maven: ['io.sentry:sentry-android:8.68.0'],
    });
}
