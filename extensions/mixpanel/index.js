import mobile from '@crossbind/core-mobile';

export default function mixpanel() {
    return mobile(import.meta.dirname, 'mixpanel', {
        product: { url: 'https://github.com/mixpanel/mixpanel-swift.git', version: '7.2.0', product: 'Mixpanel' },
        className: 'Mixpanel',
        maven: ['com.mixpanel.android:mixpanel-android:8.14.0'],
    });
}
