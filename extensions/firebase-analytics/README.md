# @crossbind/extension-firebase-analytics

Firebase Analytics · Events and user identifiers

## Install

```sh
npx crossbind add @crossbind/extension-firebase-analytics
```

```js
import firebaseAnalytics from '@crossbind/extension-firebase-analytics';

firebaseAnalytics()
```

## Use

```js
import * as sdk from '@crossbind/extension-firebase-analytics/page';

await sdk.initialize({ appId, apiKey, projectId, senderId });
await sdk.logEvent({ name: 'tutorial_complete', params: { steps: 4 } });
```

[`@crossbind/extension-app/page`](https://crossbind.dev/reference/js/app/)
