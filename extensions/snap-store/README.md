# @crossbind/extension-snap-store

Sends a Linux app's snaps to a testing channel of the Snap Store, puts what the testers have out to everyone, and sends the app's page.

## Install

```sh
npx crossbind add @crossbind/extension-snap @crossbind/extension-snap-store
```

That installs both with the app's package manager and lists them in the app's `crossbind.config.js`:

```js
import snap from '@crossbind/extension-snap';
import snapStore from '@crossbind/extension-snap-store';

export default {
    output: 'app',
    platforms: ['linux'],
    outDir: 'release',
    extensions: [snap(), snapStore()],
};
```

## Use

```sh
npx crossbind store snap-store
npx crossbind upload snap-store
npx crossbind release snap-store --rollout 10
```

An upload builds a snap for each architecture and puts it on a testing channel: `edge` unless `--channel` names `beta` or `candidate`. A release puts the newest snaps the testing channels have on `stable`, with no build, and `--rollout` gives them to a percent of the devices first. The page in `store/snap-store` goes with a release, or alone with `crossbind store snap-store --send`.

## Platforms

A Linux app, which [`snap()`](https://crossbind.dev/extensions/snap/) packs.

[The guide](https://crossbind.dev/guide/snap-store/) has what it needs, how it signs in and the page's files.
