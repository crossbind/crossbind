# @crossbind/extension-apple-sign-in

Sign in with Apple · Apple account sign-in

## Install

```sh
npx crossbind add @crossbind/extension-apple-sign-in
```

```js
import appleSignIn from '@crossbind/extension-apple-sign-in';

appleSignIn()
```

## Use

```js
import * as sdk from '@crossbind/extension-apple-sign-in/page';

const credential = await sdk.signIn({ nonce, state });
```

[`@crossbind/extension-app/page`](https://crossbind.dev/reference/js/app/)
