export const groups = [
    ['Device', [
        ['haptics', 'Haptics', 'Touch feedback'],
        ['biometrics', 'Biometrics', 'Device authentication'],
        ['local-notifications', 'Local Notifications', 'Scheduled reminders'],
        ['share', 'Share', 'System share sheet'],
        ['secure-storage', 'Secure Storage', 'Keychain and Android Keystore'],
        ['in-app-review', 'In-App Review', 'Store rating requests'],
    ]],
    ['Accounts', [
        ['apple-sign-in', 'Apple Sign-In', 'Apple account sign-in'],
        ['google-sign-in', 'Google Sign-In', 'Google account sign-in'],
        ['clerk', 'Clerk', 'Sign-in and user accounts'],
        ['supabase', 'Supabase', 'Auth, database and realtime'],
    ]],
    ['Payments', [
        ['stripe', 'Stripe', 'PaymentSheet checkout'],
        ['revenuecat', 'RevenueCat', 'Subscriptions and in-app purchases'],
        ['revenuecat-ui', 'RevenueCat UI', 'Paywalls and Customer Center'],
        ['adapty', 'Adapty', 'Paywalls and subscriptions'],
        ['superwall', 'Superwall', 'Paywall placements'],
    ]],
    ['Engagement', [
        ['branch', 'Branch', 'Referral links'],
        ['onesignal', 'OneSignal', 'Push notifications'],
        ['intercom', 'Intercom', 'Customer support'],
        ['livekit', 'LiveKit', 'Audio and video rooms'],
        ['mapbox', 'Mapbox', 'Interactive maps'],
    ]],
    ['Advertising', [
        ['admob', 'AdMob', 'Interstitial ads'],
        ['applovin-max', 'AppLovin MAX', 'Interstitial ads'],
        ['google-ump', 'Google UMP', 'Advertising consent'],
    ]],
    ['Analytics', [
        ['adjust', 'Adjust', 'Campaign attribution'],
        ['amplitude', 'Amplitude', 'Product analytics'],
        ['appsflyer', 'AppsFlyer', 'Campaign attribution and events'],
        ['meta', 'Meta', 'App events'],
        ['mixpanel', 'Mixpanel', 'Event analytics'],
        ['posthog', 'PostHog', 'Product analytics'],
        ['sentry', 'Sentry', 'Error reporting'],
    ]],
    ['Firebase', [
        ['firebase', 'Firebase', 'Default app configuration'],
        ['firebase-analytics', 'Firebase Analytics', 'Events and user identifiers'],
        ['firebase-app-check', 'Firebase App Check', 'App verification'],
        ['firebase-auth', 'Firebase Auth', 'Email and anonymous sign-in'],
        ['firebase-crashlytics', 'Firebase Crashlytics', 'Crash reports and nonfatal errors'],
        ['firebase-firestore', 'Firebase Firestore', 'Document storage'],
        ['firebase-functions', 'Firebase Functions', 'Callable functions'],
        ['firebase-messaging', 'Firebase Messaging', 'Notification permissions, tokens and topics'],
        ['firebase-performance', 'Firebase Performance', 'Custom traces'],
        ['firebase-remote-config', 'Firebase Remote Config', 'Remote settings'],
        ['firebase-storage', 'Firebase Storage', 'File storage'],
    ]],
];

export const services = groups.flatMap(([category, entries]) =>
    entries.map(([id, name, description]) => ({ id, name, description, category })));
