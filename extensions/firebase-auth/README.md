# @crossbind/extension-firebase-auth

Firebase Auth · Email and anonymous sign-in

## Install

```sh
npx crossbind add @crossbind/extension-firebase-auth
```

```js
import firebaseAuth from '@crossbind/extension-firebase-auth';

firebaseAuth()
```

## Use

```js
import * as sdk from '@crossbind/extension-firebase-auth/page';

await sdk.initialize({ appId, apiKey, projectId, senderId });
const user = await sdk.signIn({ email, password });
const token = await sdk.getIdToken();
```

[`@crossbind/extension-app/page`](https://crossbind.dev/reference/js/app/)
