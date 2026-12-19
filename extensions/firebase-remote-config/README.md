# @crossbind/extension-firebase-remote-config

Firebase Remote Config · Remote settings

## Install

```sh
npx crossbind add @crossbind/extension-firebase-remote-config
```

```js
import firebaseRemoteConfig from '@crossbind/extension-firebase-remote-config';

firebaseRemoteConfig()
```

## Use

```js
import * as sdk from '@crossbind/extension-firebase-remote-config/page';

await sdk.initialize({ appId, apiKey, projectId, senderId });
await sdk.fetchAndActivate();
const title = await sdk.getString({ key: 'title' });
```

[`@crossbind/extension-app/page`](https://crossbind.dev/reference/js/app/)
