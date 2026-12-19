// The SDK packages use the same short description in the app guide, catalog and README.
export const mobileSummaries = {
    'adapty': 'Adapty · Paywalls and subscriptions',
    'adjust': 'Adjust · Campaign attribution',
    'admob': 'AdMob · Interstitial ads',
    'amplitude': 'Amplitude · Product analytics',
    'apple-sign-in': 'Sign in with Apple · Apple account sign-in',
    'applovin-max': 'AppLovin MAX · Interstitial ads',
    'appsflyer': 'AppsFlyer · Campaign attribution and events',
    'biometrics': 'Biometrics · Device authentication',
    'branch': 'Branch · Referral links',
    'clerk': 'Clerk · Sign-in and user accounts',
    'firebase': 'Firebase · Default app configuration',
    'firebase-analytics': 'Firebase Analytics · Events and user identifiers',
    'firebase-app-check': 'Firebase App Check · App verification',
    'firebase-auth': 'Firebase Auth · Email and anonymous sign-in',
    'firebase-crashlytics': 'Firebase Crashlytics · Crash reports and nonfatal errors',
    'firebase-firestore': 'Cloud Firestore · Document storage',
    'firebase-functions': 'Cloud Functions for Firebase · Callable functions',
    'firebase-messaging': 'Firebase Cloud Messaging · Notification permissions, tokens and topics',
    'firebase-performance': 'Firebase Performance · Custom traces',
    'firebase-remote-config': 'Firebase Remote Config · Remote settings',
    'firebase-storage': 'Cloud Storage for Firebase · File storage',
    'google-sign-in': 'Google Sign-In · Google account sign-in',
    'google-ump': 'Google UMP · Advertising consent',
    'haptics': 'Haptics · Touch feedback',
    'in-app-review': 'In-app reviews · Store rating requests',
    'intercom': 'Intercom · Customer support',
    'livekit': 'LiveKit · Audio and video rooms',
    'local-notifications': 'Local notifications · Scheduled reminders',
    'mapbox': 'Mapbox · Interactive maps',
    'meta': 'Meta · App events',
    'mixpanel': 'Mixpanel · Event analytics',
    'onesignal': 'OneSignal · Push notifications',
    'posthog': 'PostHog · Product analytics',
    'revenuecat': 'RevenueCat · Subscriptions and in-app purchases',
    'revenuecat-ui': 'RevenueCat UI · Paywalls and Customer Center',
    'secure-storage': 'Secure storage · Keychain and Android Keystore',
    'sentry': 'Sentry · Error reporting',
    'share': 'Share · System share sheet',
    'stripe': 'Stripe · PaymentSheet checkout',
    'supabase': 'Supabase · Auth, database and realtime',
    'superwall': 'Superwall · Paywall placements',
};

export function mobileCatalog(translations, { Source, Install, Use }) {
    const link = '[`@crossbind/extension-app/page`](/reference/js/app/)';
    const list = {};
    const pages = {};
    const packages = {};
    for (const [name, summary] of Object.entries(mobileSummaries)) {
        const text = translations[name];
        list[summary] = text;
        packages[`${summary}.`] = `${text}.`;
        pages[`/extensions/${name}/`] = { [name]: name, [summary]: text, npm: 'npm', Source, Install, Use, [link]: link };
    }
    return { list, pages, packages };
}
