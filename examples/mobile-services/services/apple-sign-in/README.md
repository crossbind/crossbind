# Apple Sign-In for iOS

Enable Sign in with Apple for the app ID in `crossbind.config.js`. Use a signed iOS build and a test account. Try canceling and then completing the request. The native extension hashes the nonce and checks the returned state. The demo shows whether the response was complete, then discards the credential. No token is exchanged or verified by a server. This extension supports iOS only.

[Run the mobile services app](../../README.md)
