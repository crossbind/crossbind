import mobile from '@crossbind/core-mobile';

export default function superwall() {
    return mobile(import.meta.dirname, 'superwall', {
        product: { url: 'https://github.com/superwall/Superwall-iOS.git', version: '4.20.0', product: 'SuperwallKit' },
        className: 'Superwall',
        maven: ['com.superwall.sdk:superwall-android:2.12.0'],
    });
}
