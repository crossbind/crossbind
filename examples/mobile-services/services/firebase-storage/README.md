# Firebase Storage for iOS and Android

Use a disposable bucket that permits this client to access the `crossbind-demo/` prefix. Keep production rules unchanged. Enter the bucket hostname, upload a short note, request its download URL and remove the file before closing the app. The app keeps the current file reference in memory. If you close it early, clean up the displayed path in your test bucket.

## Connect

Use a disposable Firebase project. Register the application ID from `crossbind.config.js` for the target platform. Enter the platform app ID, project ID, sender ID and client API key on the device. To prefill these public settings, copy `.env.example` to `.env.local` before building. Change the app ID when switching platforms. Keep private credentials out of the project.

[Run the mobile services app](../../README.md)
