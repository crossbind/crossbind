# Mobile service integration fixture

This fixture exercises the application host with all 41 mobile extensions. Apple sign-in is included only in the iOS target. The two AdMob application IDs are Google's sample IDs. The Google client ID is a placeholder used to register a URL scheme.

From the workspace root, run the command for the platform under test.

```sh
pnpm --filter @crossbind/e2e-mobile-services build:ios
pnpm --filter @crossbind/e2e-mobile-services build:android
```

Build the generated Xcode project for an iOS simulator with simulator signing enabled, or install the Android APK in an emulator. The Keychain check needs the application identifier that Xcode includes in the simulator entitlements. An unsigned build can fail with `-34018`. For a local simulator build use `CODE_SIGNING_ALLOWED=YES CODE_SIGN_IDENTITY=-`. Launch the app and check for `Mobile bridge passed`. This checks a successful boolean response from Firebase before initialization and rejected calls to RevenueCat, RevenueCat UI, Adapty, Branch, AppLovin MAX, Intercom, Meta, PostHog, Mixpanel, Amplitude, Adjust, Firestore, Storage, Functions and Performance before configuration. A launch failure can indicate a provider that requires credentials before the app can supply them.

Launch the app twice without deleting its data. It should report `Mobile bridge passed` and then `restored`. The page writes a test value to secure storage, overwrites it, reads it and deletes it before storing a restart marker. It also checks biometrics availability, the UMP status, local notification cancellation and listener errors. The App Check initializer must run before other Firebase calls in a real app. This fixture only tests its uninitialized token error.

On an isolated Android emulator, launch the activity with extras `google.message_id` set to a test string and `probe` set to `opened`. Check for a single `opened` suffix. Repeat after stopping the app to test the queued event on cold start. This simulates notification routing locally. It does not use the FCM backend.

The fixture checks that Clerk, Supabase, Mapbox and LiveKit reject missing credentials before loading the web clients. It also loads the Supabase client and reads an empty local session. It makes no purchase, sign-in or ad request. It does not verify delivery of notifications, vendor dashboards, symbol uploads or transactions. Test these separately with sandbox accounts and provider configuration.

When changing Android SDK versions, resolve the affected extension on its own and again with the other services, each time from an empty Gradle home: a home that has read a library before does not read its parent POMs and BOMs again, so they would be missing from the metadata. Check the artifacts in Gradle's SHA-256 verification metadata against the upstream release before updating the extension's `native/verification.xml` and the shared transitive entries in `core/mobile/verification.xml`. Run the builds again with dependency verification enabled.
