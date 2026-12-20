# Firebase Functions for iOS and Android

Use a callable test function that accepts a JSON object and returns JSON. For example, an echo handler can return the request data. Enter its deployed name and region, edit the sample message, send it and inspect the response. The demo has no signed-in user. Use a test endpoint that supports this client and avoid production actions.

## Connect

Use a disposable Firebase project. Register the application ID from `crossbind.config.js` for the target platform. Enter the platform app ID, project ID, sender ID and client API key on the device. To prefill these public settings, copy `.env.example` to `.env.local` before building. Change the app ID when switching platforms. Keep private credentials out of the project.

[Run the mobile services app](../../README.md)
