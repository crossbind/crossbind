import mobile from '@crossbind/core-mobile';

export default function googleSignIn({ iosClientId } = {}) {
    return mobile(import.meta.dirname, 'google-sign-in', {
        product: { url: 'https://github.com/google/GoogleSignIn-iOS.git', version: '9.2.0', product: 'GoogleSignIn' },
        className: 'GoogleSignIn',
        maven: [
            'com.google.android.libraries.identity.googleid:googleid:1.1.1',
            'androidx.credentials:credentials-play-services-auth:1.6.0',
            'org.jetbrains.kotlinx:kotlinx-coroutines-android:1.10.2',
        ],
        check(platform) {
            if (platform === 'ios' && !iosClientId) throw new Error('googleSignIn requires iosClientId on iOS');
        },
        schemes: iosClientId ? [iosClientId.split('.').reverse().join('.')] : [],
    });
}
