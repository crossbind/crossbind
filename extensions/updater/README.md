# @crossbind/extension-updater

A desktop app's own updates, each checked against its Ed25519 signature.

## Install

```sh
npx crossbind add @crossbind/extension-updater
```

That installs it with the app's package manager and lists it in the app's `crossbind.config.js`, with the address of the
manifest an update is listed in and the Ed25519 public key that checks it:

```js
import updater from '@crossbind/extension-updater/crossbind.extension.js';

export default {
    target: { runtimeEnv: 'app' },
    extensions: [updater({ url: 'https://example.com/updates/notes-{platform}-{arch}.update.json', publicKey: '…' })],
};
```

`npx crossbind app key updater` makes the key pair; a build with the private key in `CROSSBIND_UPDATER_PRIVATE_KEY`
writes each platform's update and its signed manifest beside the app.

## Use

```js
import { updater } from '@crossbind/extension-updater/page';

const update = await updater.check();
if (update) await updater.install();
```

`updater.install` downloads the version `updater.check` found, installs it once its signature holds, then quits the app
and opens the new one.

## Platforms

macOS, Linux and Windows. A Linux app updates itself from what `tar-gz` makes, and a Windows app from what `nsis` makes. An iOS or Android app updates through its store, and a Windows app installed from its MSIX package through Windows: `updater.check()` rejects there.

A store whose build takes no update of the app's own, as the Microsoft Store and the Mac App Store, leaves updater out
of the build it publishes. GitHub Releases reads its url to warn where the app would not update from the newest release.

[app.md](https://github.com/crossbind/crossbind/blob/main/docs/api/app.md#updates) has the manifest and where to put it.

It carries Monocypher 4.0.3 (BSD-2-Clause or CC0-1.0), whose Ed25519 and SHA-512 check an update, in `native/monocypher/`;
provenance in its README.
