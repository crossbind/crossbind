# @crossbind/extension-firebase-app-check

Firebase App Check · App verification

## Install

```sh
npx crossbind add @crossbind/extension-firebase-app-check
```

```js
import firebaseAppCheck from '@crossbind/extension-firebase-app-check';

firebaseAppCheck({ environment: 'development' })
```

## Use

```js
import * as sdk from '@crossbind/extension-firebase-app-check/page';

await sdk.initialize({ appId, apiKey, projectId, senderId });
const token = await sdk.getToken();
```

[`@crossbind/extension-app/page`](https://crossbind.dev/reference/js/app/)
