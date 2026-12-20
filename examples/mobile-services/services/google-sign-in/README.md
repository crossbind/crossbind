# Google Sign-In for iOS and Android

Use a test OAuth project. Copy `.env.example` to `.env.local` in the app root. For iOS, register the bundle ID from `crossbind.config.js`, set `VITE_GOOGLE_IOS_CLIENT_ID` and rebuild. An unconfigured build registers a sample scheme and leaves iOS sign-in unavailable. On Android, register the package and signing certificate and enter the web client ID. Set `VITE_GOOGLE_WEB_CLIENT_ID` to prefill it. That field is optional on iOS.

Try canceling the picker, choosing an account and signing out. The demo discards the ID token. No backend session is created.

[Run the mobile services app](../../README.md)
