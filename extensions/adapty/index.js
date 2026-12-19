import mobile from '@crossbind/core-mobile';

export default function adapty() {
    return mobile(import.meta.dirname, 'adapty', {
        product: { url: 'https://github.com/adaptyteam/AdaptySDK-iOS.git', version: '4.6.1', product: 'Adapty' },
        className: 'Adapty',
        maven: ['io.adapty:android-sdk:4.6.0'],
    });
}
