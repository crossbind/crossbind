# @crossbind/extension-clerk

Clerk · Sign-in and user accounts

## Install

```sh
npx crossbind add @crossbind/extension-clerk
```

```js
import clerk from '@crossbind/extension-clerk';

clerk()
```

## Use

```js
import * as sdk from '@crossbind/extension-clerk/page';

const clerk = await sdk.initialize({ publishableKey });
const user = clerk.user;
const signOut = () => clerk.signOut();
```

[`@crossbind/extension-app/page`](https://crossbind.dev/reference/js/app/)
