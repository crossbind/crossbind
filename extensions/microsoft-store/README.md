# @crossbind/extension-microsoft-store

Sends a Windows app's MSIX packages and listing to the Microsoft Store through Partner Center's submission API, and
submits them for certification.

## Install

```sh
npx crossbind add @crossbind/extension-microsoft-store
```

That installs it with the app's package manager and lists it in the app's `crossbind.config.js`:

```js
import microsoftStore from '@crossbind/extension-microsoft-store/crossbind.extension.js';

export default {
    target: { runtimeEnv: 'app' },
    extensions: [microsoftStore()],
};
```

## Use

```sh
npx crossbind app store microsoft-store
npx crossbind app store microsoft-store --send
npx crossbind app upload microsoft-store
npx crossbind app release microsoft-store --rollout 10
```

`crossbind app store` lists what only Partner Center does: reserving the app's name as an "MSIX or PWA app", whose
identity goes in `msix({ name, publisher, publisherDisplayName })`; the Entra ID application its API takes, whose tenant
the account's owner associates first; and what the app's first submission still wants there, its age ratings first. An
upload builds the MSIX packages, x64 and arm64, and leaves them with the listing in `store/microsoft-store` in a
submission of the app, not submitted yet; the app's first goes up the same way and is finished in Partner Center. A
release puts the listing into that submission again and commits it for certification, with no build, and `--rollout`
gives the packages to a share of the app's users first. `crossbind app store microsoft-store --send` sends the listing
alone, with no build, in a submission of the packages Partner Center has, and stops at one an upload left, naming the
release.

## Platforms

A Windows app.

[app.md](https://github.com/crossbind/crossbind/blob/main/docs/api/app.md#microsoft-store) has what it needs, the
listing's files and how an upload asks for what is missing.
