# Firebase Auth for iOS and Android

Use a disposable Firebase project. Register the application ID in `crossbind.config.js` for the target platform. Enable the anonymous and email/password providers. Enter the platform app ID, project ID, sender ID and client API key on the device. To prefill those public fields, copy `.env.example` to `.env.local` and restart the build. Switch the app ID when changing platforms.

Try a guest session, request a token and sign out. Create a test account, sign out and sign in again with the same email. Check the user ID after reopening the app and reconnecting the project. The page discards the token after checking that it was received. Creating accounts changes your test project.

[Run the mobile services app](../../README.md)
