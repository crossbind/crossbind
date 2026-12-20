# Firebase Remote Config for iOS and Android

In a test project, publish a string named `welcome_message`, a boolean named `beta_enabled` and a number named `daily_limit`. Read the active values, fetch and activate, then read each again. The demo also accepts other keys. A successful fetch can leave previously active values in place.

## Connect

Use a disposable Firebase project. Register the application ID from `crossbind.config.js` for the target platform. Enter the platform app ID, project ID, sender ID and client API key on the device. To prefill these public settings, copy `.env.example` to `.env.local` before building. Change the app ID when switching platforms. Keep private credentials out of the project.

[Run the mobile services app](../../README.md)
