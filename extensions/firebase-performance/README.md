# @crossbind/extension-firebase-performance

Firebase Performance · Custom traces

## Install

```sh
npx crossbind add @crossbind/extension-firebase-performance
```

```js
import firebasePerformance from '@crossbind/extension-firebase-performance';

firebasePerformance()
```

## Use

```js
import * as sdk from '@crossbind/extension-firebase-performance/page';

await sdk.initialize({ appId, apiKey, projectId, senderId });
const name = 'load_report';
await sdk.startTrace({ name });
try {
    await loadReport();
} finally {
    await sdk.stopTrace({ name });
}
```

[`@crossbind/extension-app/page`](https://crossbind.dev/reference/js/app/)
