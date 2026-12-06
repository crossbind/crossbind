# @crossbind/extension-google-play

Sends an Android bundle to a Google Play testing track, puts what the testers have out on production, at a staged
rollout's share, and sends the app's listing alone.

## Install

```sh
npx crossbind add @crossbind/extension-google-play
```

That installs it with the app's package manager and lists it in the app's `crossbind.config.js`:

```js
import googlePlay from '@crossbind/extension-google-play/crossbind.extension.js';

export default {
    target: { runtimeEnv: 'app' },
    extensions: [googlePlay()],
};
```

## Use

```sh
npx crossbind app upload google-play --track beta
npx crossbind app release google-play --rollout 10
npx crossbind app store google-play --send
```

An upload builds the Android app with the next versionCode Google Play takes and puts its bundle out to the testers of
a testing track: `internal` unless `--track` names another. `crossbind app upload -p android` with no store name uses
it. A release puts the newest release the testing tracks have out on production, with no build, and `--rollout` gives
it to a percent of the users first. The listing in `store/google-play`, its texts, images and settings, goes with a
release, or alone with `crossbind app store google-play --send`; an upload sends the release's notes.

## Platforms

An Android app.

[app.md](https://github.com/crossbind/crossbind/blob/main/docs/api/app.md#google-play) has what it needs before the build, and how it asks for what is missing.
