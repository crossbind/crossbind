# Firebase Messaging for iOS and Android

Configure Cloud Messaging for a test app. On iOS the extension requests the development push entitlement. Use a properly signed device with APNs configured. Start listening and request permission. Get the device token to target a test message, then hide it. Try a foreground message, a notification tap and a topic subscription. Watch for registration changes. Unsubscribe and stop listening when finished. No message is sent by this app.

## Connect

Use a disposable Firebase project. Register the application ID from `crossbind.config.js` for the target platform. Enter the platform app ID, project ID, sender ID and client API key on the device. To prefill these public settings, copy `.env.example` to `.env.local` before building. Change the app ID when switching platforms. Keep private credentials out of the project.

[Run the mobile services app](../../README.md)
