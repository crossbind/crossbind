# Mobile services

One iOS and Android app with a searchable directory of service demos. Choose a category or search by name or feature. Open a service and tap Services to return. Sign in with Apple appears only on iOS.

## Run

Install dependencies in the project or at the workspace root. From this folder, run `pnpm ios` with Xcode or `pnpm android` with Docker and a connected device or emulator. See the [app guide](https://crossbind.dev/guide/apps/). Use `pnpm build:ios` for an Xcode project or `pnpm build:android` for an APK in `release/`.

The [service folders](services/) contain the pages, their code and setup notes. Paths to `.env.example`, `.env.local` and `crossbind.config.js` in these notes refer to the app root. Prefill only public client settings. Use test accounts and sandbox products. Enter short-lived tokens on the device and keep signing secrets on your server.

The demos share one application ID and native SDK state. Use a single Firebase project per run. AdMob and Google UMP share their platform app IDs. Relaunch to change settings for SDKs that initialize once. For a device build, configure signing and capabilities including push notifications and Sign in with Apple.

Run `pnpm test` to check navigation and each bundled page against a simulated host. Check live service behavior on a configured device.
