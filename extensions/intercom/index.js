import mobile from '@crossbind/core-mobile';

export default function intercom() {
    return mobile(import.meta.dirname, 'intercom', {
        product: { url: 'https://github.com/intercom/intercom-ios-sp.git', version: '19.14.0', product: 'Intercom' },
        className: 'Intercom',
        maven: ['io.intercom.android:intercom-sdk-base:19.1.0'],
    });
}
