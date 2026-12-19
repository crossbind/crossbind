import mobile from '@crossbind/core-mobile';

export default function appleSignIn() {
    return mobile(import.meta.dirname, 'apple-sign-in', {
        ios: { entitlements: { 'com.apple.developer.applesignin': ['Default'] } },
    });
}
