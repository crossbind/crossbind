# @crossbind/extension-secure-storage

Secure storage · Keychain and Android Keystore

## Install

```sh
npx crossbind add @crossbind/extension-secure-storage
```

```js
import secureStorage from '@crossbind/extension-secure-storage';

secureStorage()
```

## Use

```js
import * as sdk from '@crossbind/extension-secure-storage/page';

await sdk.setItem({ key: 'session', value: sessionToken });
const session = await sdk.getItem({ key: 'session' });
await sdk.removeItem({ key: 'session' });
```

[`@crossbind/extension-app/page`](https://crossbind.dev/reference/js/app/)
