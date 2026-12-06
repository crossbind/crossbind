# @crossbind/extension-github

Puts a desktop app's installers and update on a GitHub release.

## Install

```sh
npx crossbind add @crossbind/extension-github
```

That installs it with the app's package manager and lists it in the app's `crossbind.config.js`:

```js
import github from '@crossbind/extension-github/crossbind.extension.js';

export default {
    target: { runtimeEnv: 'app' },
    extensions: [github()],
};
```

## Use

```sh
npx crossbind app upload github -p macos
npx crossbind app release github
```

An upload builds the desktop app and puts its installers, and with `updater()` its update and the update's manifest, on
the draft GitHub release of the version `package.json` gives. A release puts the draft out, with no build.

## Platforms

macOS, Linux and Windows apps.

[app.md](https://github.com/crossbind/crossbind/blob/main/docs/api/app.md#github-releases) has the token it takes and the address updater's `url` points at.
