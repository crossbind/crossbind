# @crossbind/extension-google-play

Sends an Android bundle to a Google Play testing track, puts what the testers have out on production, at a staged
rollout's share, and sends the app's listing alone.

## Install

```sh
npx crossbind add @crossbind/extension-google-play
```

That installs it with the app's package manager and lists it in the app's `crossbind.config.js`:

```js
import googlePlay from '@crossbind/extension-google-play';

export default {
    output: 'app',
    platforms: ['host'],
    outDir: 'release',
    extensions: [googlePlay()],
};
```

## Use

```sh
npx crossbind upload google-play -p android --track beta
npx crossbind release google-play -p android --rollout 10
npx crossbind store google-play -p android --send
```

An upload builds the Android app with the next versionCode Google Play takes and puts its bundle out to the testers of
a testing track: `internal` unless `--track` names another. Add `-p android` unless `platforms` in
`crossbind.config.js` names `android`. A release puts the newest release the testing tracks have out on production, with
no build, and `--rollout` gives it to a percent of the users first. The listing in `store/google-play`, its texts,
images and settings, goes with a release, or alone with `crossbind store google-play --send`; an upload sends the
release's notes.

## Platforms

An Android app.

[The guide](https://crossbind.dev/guide/google-play/) has what it needs before the build, and how it asks for what is missing.
