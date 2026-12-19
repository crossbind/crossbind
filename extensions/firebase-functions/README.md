# @crossbind/extension-firebase-functions

Cloud Functions for Firebase · Callable functions

## Install

```sh
npx crossbind add @crossbind/extension-firebase-functions
```

```js
import firebaseFunctions from '@crossbind/extension-firebase-functions';

firebaseFunctions()
```

## Use

```js
import * as sdk from '@crossbind/extension-firebase-functions/page';

await sdk.initialize({ appId, apiKey, projectId, senderId });
const result = await sdk.call({ name: 'createReport', data: { format: 'pdf' } });
```

[`@crossbind/extension-app/page`](https://crossbind.dev/reference/js/app/)
