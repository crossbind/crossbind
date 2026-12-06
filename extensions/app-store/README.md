# @crossbind/extension-app-store

Uploads an iOS or a macOS app to App Store Connect, for TestFlight and App Review.

## Install

```sh
npx crossbind add @crossbind/extension-app-store
```

That installs it with the app's package manager and lists it in the app's `crossbind.config.js`:

```js
import appStore from '@crossbind/extension-app-store/crossbind.extension.js';

export default {
    target: { runtimeEnv: 'app' },
    extensions: [appStore()],
};
```

## Use

```sh
npx crossbind app store app-store
npx crossbind app store app-store --send
npx crossbind app upload app-store
npx crossbind app release app-store -p macos --rollout 10
```

An upload sends the iOS app, then the macOS one; `-p` sends one alone, and `crossbind app upload -p ios` with no
store name comes here. `crossbind app store` lists what only Apple's sites take, and `crossbind app store app-store
--send` sends the listing in `store/app-store` alone, with no build, into the version of `package.json`'s number,
through the App Store Connect API key.

- **iOS:** the upload builds the app with the next build number, archives it and uploads it to App Store Connect,
  whose TestFlight hands it to testers.
- **macOS:** the upload builds the app in the App Sandbox, without its updater and for macOS 13 or later, and Xcode
  exports it into the iOS app's record, as a universal purchase. Xcode's account or an Admin key signs the app and its
  installer package in the cloud, so you make no certificate by hand.

A release hands the version to App Review, with no build, with the newest build of it TestFlight's testers have and the
listing in `store/app-store`: its `APP_DESKTOP` screenshots go with the macOS version, the others with the iOS one.
`--rollout` releases what App Review approves in phases over 7 days.

## Platforms

An iOS app, built on a Mac with Xcode, and a macOS app, built and uploaded on macOS.

[app.md](https://github.com/crossbind/crossbind/blob/main/docs/api/app.md#app-store-connect) has what it needs before the build and how it asks for what is missing, and its [Mac App Store](https://github.com/crossbind/crossbind/blob/main/docs/api/app.md#mac-app-store) section what the App Sandbox changes.
