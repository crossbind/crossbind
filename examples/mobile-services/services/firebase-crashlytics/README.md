# Firebase Crashlytics for iOS and Android

Enable collection and assign a synthetic user ID. Add a log entry and record a nonfatal error. Reopen the app and check the test project for the report and breadcrumb. This demo does not upload symbols or force a crash.

## Connect

Use a disposable Firebase project. Register the application ID from `crossbind.config.js` for the target platform. Enter the platform app ID, project ID, sender ID and client API key on the device. To prefill these public settings, copy `.env.example` to `.env.local` before building. Change the app ID when switching platforms. Keep private credentials out of the project.

[Run the mobile services app](../../README.md)
