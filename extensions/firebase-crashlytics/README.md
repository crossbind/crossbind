# @crossbind/extension-firebase-crashlytics

Firebase Crashlytics · Crash reports and nonfatal errors

## Install

```sh
npx crossbind add @crossbind/extension-firebase-crashlytics
```

```js
import firebaseCrashlytics from '@crossbind/extension-firebase-crashlytics';

firebaseCrashlytics()
```

## Use

```js
import * as sdk from '@crossbind/extension-firebase-crashlytics/page';

await sdk.initialize({ appId, apiKey, projectId, senderId });
await sdk.recordError({ message: 'Image decoder failed' });
```

[`@crossbind/extension-app/page`](https://crossbind.dev/reference/js/app/)
