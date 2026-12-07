# @crossbind/extension-app

The app host: a project's page in the system webview and its bindings native in Hermes, as an app for macOS, Linux, Windows, iOS and Android.

## Install

```sh
npx crossbind add @crossbind/extension-app
```

That installs it with the app's package manager and lists `app()` in the app's `crossbind.config.js`, whose options are the app's settings; `target: { runtimeEnv: 'app' }` makes the project an app:

```js
import app from '@crossbind/extension-app/crossbind.extension.js';

export default {
    target: { runtimeEnv: 'app' },
    extensions: [app({ name: 'My App', id: 'com.example.myapp', icon: 'icon.png' })],
};
```

## Use

```sh
npx crossbind app dev
npx crossbind app build -p ios
```

`crossbind app dev` opens the app on the tool's dev server, and `crossbind app build` makes it for this machine or the platform `-p` names: a macOS, Linux or Windows app, an Xcode project for iOS, or an Android APK. The page imports `crossbind/app` for the app's own functions and events.

## Options

`app({ … })` takes the app's settings, each optional: its name, id, icon and window, the links and files that open it, the reasons it gives for devices, its installers and its stores. [app.md](https://github.com/crossbind/crossbind/blob/main/docs/api/app.md) has each.

## Platforms

macOS, Linux, Windows, iOS and Android. Its own extensions, as `links` and `files`, come with it.

It carries webview/webview (MIT), JSI's `jsi.cpp` (MIT) and the WebView2 SDK's license (BSD-3-Clause) in `third_party/`; an app links Hermes (MIT), the release React Native publishes, built from its pinned source on Linux and Windows.
