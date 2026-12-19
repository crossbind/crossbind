# @crossbind/extension-firebase

Firebase · Default app configuration

## Install

```sh
npx crossbind add @crossbind/extension-firebase
```

```js
import firebase from '@crossbind/extension-firebase';

firebase()
```

## Use

```js
import * as sdk from '@crossbind/extension-firebase/page';

await sdk.initialize({ appId, apiKey, projectId, senderId });
```

[`@crossbind/extension-app/page`](https://crossbind.dev/reference/js/app/)
