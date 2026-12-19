import mobile from '@crossbind/core-mobile';

export default function localNotifications() {
    return mobile(import.meta.dirname, 'local-notifications', {
        className: 'LocalNotifications',
        android: { permissions: ['android.permission.POST_NOTIFICATIONS'], manifest: 'native/AndroidManifest.xml' },
    });
}
