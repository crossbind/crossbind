import mobile from '@crossbind/core-mobile';

export default function onesignal({ environment = 'development' } = {}) {
    return mobile(import.meta.dirname, 'onesignal', {
        product: { url: 'https://github.com/OneSignal/OneSignal-XCFramework.git', version: '5.9.0', product: 'OneSignalFramework' },
        className: 'OneSignal',
        maven: ['com.onesignal:OneSignal:5.11.1', 'org.jetbrains.kotlinx:kotlinx-coroutines-android:1.10.2'],
        ios: { entitlements: { 'aps-environment': environment } },
        android: { permissions: ['android.permission.POST_NOTIFICATIONS'] },
    });
}
