import mobile from '@crossbind/core-mobile';

export default function posthog() {
    return mobile(import.meta.dirname, 'posthog', {
        product: { url: 'https://github.com/PostHog/posthog-ios.git', version: '4.5.5', product: 'PostHog' },
        className: 'PostHog',
        maven: ['com.posthog:posthog-android:4.3.4'],
    });
}
