# @crossbind/extension-google-sign-in

Google Sign-In · Google account sign-in

## Install

```sh
npx crossbind add @crossbind/extension-google-sign-in
```

```js
import googleSignIn from '@crossbind/extension-google-sign-in';

googleSignIn({ iosClientId })
```

## Use

```js
import * as sdk from '@crossbind/extension-google-sign-in/page';

const { idToken } = await sdk.signIn({ clientId, serverClientId });
```

[`@crossbind/extension-app/page`](https://crossbind.dev/reference/js/app/)
