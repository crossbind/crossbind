import mobile from '@crossbind/core-mobile';

export default function share() {
    return mobile(import.meta.dirname, 'share', {
        className: 'Share',
        android: { manifest: 'native/AndroidManifest.xml', resources: 'native/res' },
    });
}
