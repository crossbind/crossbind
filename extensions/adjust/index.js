import mobile from '@crossbind/core-mobile';

export default function adjust() {
    return mobile(import.meta.dirname, 'adjust', {
        product: { url: 'https://github.com/adjust/ios_sdk.git', version: '5.8.2', product: 'AdjustSdk' },
        className: 'Adjust',
        maven: ['com.adjust.sdk:adjust-android:5.8.1', 'com.android.installreferrer:installreferrer:2.2'],
    });
}
