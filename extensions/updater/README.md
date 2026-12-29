# @crossbind/extension-updater

An app's own updates, whole or of its page alone, each checked against its Ed25519 signature.

## Install

```sh
npx crossbind add @crossbind/extension-updater
```

That installs it with the app's package manager and lists it in the app's `crossbind.config.js`, with the address of the
manifest an update is listed in and the Ed25519 public key that checks it:

```js
import updater from '@crossbind/extension-updater';

export default {
    output: 'app',
    platforms: ['host'],
    outDir: 'release',
    extensions: [updater({ url: 'https://example.com/updates/notes-{platform}-{arch}.update.json', publicKey: '…' })],
};
```

`npx crossbind key create updater` makes the key pair; a build with the private key in `CROSSBIND_UPDATER_PRIVATE_KEY`
writes each platform's update and its signed manifest beside the app.

## Use

```js
import { updater } from '@crossbind/extension-updater/page';

const update = await updater.check();
if (update) await updater.install();
```

`updater.install` downloads the version `updater.check` found, installs it once its signature holds, then quits the app
and opens the new one.

With `pageUrl` beside `publicKey`, an app from a store takes a new page without a new version there.
`npx crossbind updater build` makes that update, `npx crossbind updater upload` puts it into the Cloudflare R2 bucket
`uploadTo` names, and the page keeps it with `updater.ready()`.
[The guide](https://crossbind.dev/guide/updates/#page-updates) has the steps.

## Platforms

macOS, Linux and Windows. A Linux app updates itself from what `tar-gz` makes, and a Windows app from what `nsis` makes. An iOS or Android app updates through its store, and a Windows app installed from its MSIX package through Windows: `updater.check()` rejects there, unless the app takes updates of its page.

The Mac App Store, the Microsoft Store and the Snap Store update their apps themselves: in the builds they get, updater
takes updates of the page alone. GitHub Releases reads its url to warn where the app would not update from the newest release.

[The reference](https://crossbind.dev/reference/app/updates/) has the manifest and where to put it.

It carries Monocypher 4.0.3 (BSD-2-Clause or CC0-1.0), whose Ed25519 and SHA-512 check an update, in `native/monocypher/`;
provenance in its README.
