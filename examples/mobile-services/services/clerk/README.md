# Clerk for iOS and Android

Use a Clerk test instance with a supported sign-in method and an origin that the instance accepts. Enter the test publishable key on the device or set `VITE_CLERK_PUBLISHABLE_KEY` in `.env.local` before building. Keep secret keys out of the app.

Open Clerk’s sign-up and sign-in screens. With a test session, open the profile, check whether a token is available and sign out. The session indicator follows the SDK listener. The token and account details stay out of the activity log.

[Run the mobile services app](../../README.md)
