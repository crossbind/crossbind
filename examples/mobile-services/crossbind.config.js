import { loadEnv } from 'vite';
import app from '@crossbind/extension-app';
import admob from '@crossbind/extension-admob';
import appleSignIn from '@crossbind/extension-apple-sign-in';
import appsflyer from '@crossbind/extension-appsflyer';
import firebase from '@crossbind/extension-firebase';
import firebaseAnalytics from '@crossbind/extension-firebase-analytics';
import firebaseAuth from '@crossbind/extension-firebase-auth';
import firebaseCrashlytics from '@crossbind/extension-firebase-crashlytics';
import firebaseMessaging from '@crossbind/extension-firebase-messaging';
import firebaseRemoteConfig from '@crossbind/extension-firebase-remote-config';
import googleSignIn from '@crossbind/extension-google-sign-in';
import onesignal from '@crossbind/extension-onesignal';
import revenuecat from '@crossbind/extension-revenuecat';
import sentry from '@crossbind/extension-sentry';
import stripe from '@crossbind/extension-stripe';
import superwall from '@crossbind/extension-superwall';
import adjust from '@crossbind/extension-adjust';
import amplitude from '@crossbind/extension-amplitude';
import firebaseFirestore from '@crossbind/extension-firebase-firestore';
import firebaseFunctions from '@crossbind/extension-firebase-functions';
import firebasePerformance from '@crossbind/extension-firebase-performance';
import firebaseStorage from '@crossbind/extension-firebase-storage';
import mixpanel from '@crossbind/extension-mixpanel';
import posthog from '@crossbind/extension-posthog';
import biometrics from '@crossbind/extension-biometrics';
import firebaseAppCheck from '@crossbind/extension-firebase-app-check';
import googleUmp from '@crossbind/extension-google-ump';
import haptics from '@crossbind/extension-haptics';
import inAppReview from '@crossbind/extension-in-app-review';
import localNotifications from '@crossbind/extension-local-notifications';
import secureStorage from '@crossbind/extension-secure-storage';
import share from '@crossbind/extension-share';
import adapty from '@crossbind/extension-adapty';
import applovinMax from '@crossbind/extension-applovin-max';
import branch from '@crossbind/extension-branch';
import clerk from '@crossbind/extension-clerk';
import intercom from '@crossbind/extension-intercom';
import livekit from '@crossbind/extension-livekit';
import mapbox from '@crossbind/extension-mapbox';
import meta from '@crossbind/extension-meta';
import revenuecatUi from '@crossbind/extension-revenuecat-ui';
import supabase from '@crossbind/extension-supabase';

// AdMob and UMP share one application ID per platform.
const env = loadEnv('production', import.meta.dirname, ['VITE_GOOGLE_', 'UMP_']);

export default {
    name: 'MobileServices',
    output: 'app',
    platforms: ['ios', 'android'],
    outDir: 'release',
    extensions: [
        app({
            id: 'dev.crossbind.example.mobileservices',
            permissions: {
                camera: 'Share video with participants in the room.',
                microphone: 'Share audio with participants in the room.',
            },
        }),
        adapty(), applovinMax(), branch(), clerk(), intercom(), livekit(), mapbox(), meta(), revenuecatUi(), supabase(),
        biometrics({ faceIdUsage: 'Use Face ID to reveal a sample ticket.' }), firebaseAppCheck(), googleUmp({ useAdMob: true }), haptics(),
        inAppReview(), localNotifications(), secureStorage(), share(),
        adjust(), amplitude(), mixpanel(), posthog(),
        firebaseFirestore(), firebaseFunctions(), firebasePerformance(), firebaseStorage(),
        admob({
            iosAppId: env.UMP_IOS_APP_ID || 'ca-app-pub-3940256099942544~1458002511',
            androidAppId: env.UMP_ANDROID_APP_ID || 'ca-app-pub-3940256099942544~3347511713',
        }),
        appleSignIn(), appsflyer(), firebase(), firebaseAnalytics(), firebaseAuth(), firebaseCrashlytics(),
        firebaseMessaging(), firebaseRemoteConfig(), googleSignIn({ iosClientId: env.VITE_GOOGLE_IOS_CLIENT_ID || '123-test.apps.googleusercontent.com' }),
        onesignal(), revenuecat(), sentry(), stripe(), superwall(),
    ],
};
