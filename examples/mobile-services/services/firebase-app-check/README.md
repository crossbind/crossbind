# Firebase App Check for iOS and Android

Register App Attest for iOS or Play Integrity for Android in your test project. This app calls the App Check initializer before any Firebase access. Use a properly provisioned build on a supported device. The simulator or a locally signed test APK may fail attestation. Request a token, then force a refresh. The value is never displayed or logged.

## Connect

Use a disposable Firebase project. Register the application ID from `crossbind.config.js` for the target platform. Enter the platform app ID, project ID, sender ID and client API key on the device. To prefill these public settings, copy `.env.example` to `.env.local` before building. Change the app ID when switching platforms. Keep private credentials out of the project.

[Run the mobile services app](../../README.md)
