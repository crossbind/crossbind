# @crossbind/extension-meta-horizon-store

Sends an Android app to a testing channel of the Meta Horizon Store, and puts what the testers have out to everyone.

## Install

```sh
npx crossbind add @crossbind/extension-meta-horizon-store
```

That installs it with the app's package manager and lists it in the app's `crossbind.config.js`:

```js
import app from '@crossbind/extension-app';
import metaHorizonStore from '@crossbind/extension-meta-horizon-store';
import quest from '@crossbind/extension-quest';

export default {
    output: 'app',
    platforms: ['android'],
    extensions: [
        app({ id: 'dev.example.app' }),
        quest(),
        metaHorizonStore({ appId: '1234567890123456', ageGroup: 'TEENS_AND_ADULTS' }),
    ],
};
```

`appId` is the App ID that Meta's dashboard shows under Development › API. `ageGroup` is `TEENS_AND_ADULTS`, `MIXED_AGES` or `CHILDREN`.

## Use

```sh
npx crossbind store meta-horizon-store
npx crossbind upload meta-horizon-store
npx crossbind release meta-horizon-store
```

An upload builds the APK, signs it with the app's release key and puts it on a testing channel: `alpha` unless `--channel` names another. The text in `store/meta-horizon-store/release_notes.txt` goes with it as its release notes. A release copies the newest build of the testing channels to the store, with no build. Invite your own account to the testing channel in the dashboard: Meta shows its builds to members alone, and a release needs to see them.

A new app goes to Meta's review once you press Submit for Review in the dashboard. After Meta has approved it, a release goes out to everyone at once. The app's page, its pictures and a phased release are set in the dashboard alone. [The guide](https://crossbind.dev/guide/meta-horizon-store/) goes through all of it, from your organization's verification to the review.

An upload runs [Meta's `ovr-platform-util`](https://developers.meta.com/vr/resources/publish-reference-platform-command-line-utility/), from the PATH or from where `crossbind config set OVR_PLATFORM_UTIL` says. On a terminal it asks for your account's token, which the dashboard makes under Account › Account settings, and keeps it in the system keychain. CI sets `CROSSBIND_META_HORIZON_STORE_TOKEN`. Meta's program takes the token on its command line, where other users of the machine can see it while it runs.

## Platforms

An Android app, in a window with [`quest()`](https://crossbind.dev/extensions/quest/) or with a VR scene.
