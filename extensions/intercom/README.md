# @crossbind/extension-intercom

Intercom · Customer support

## Install

```sh
npx crossbind add @crossbind/extension-intercom
```

```js
import intercom from '@crossbind/extension-intercom';

intercom()
```

## Use

```js
import * as sdk from '@crossbind/extension-intercom/page';

await sdk.initialize({ appId, apiKey });
await sdk.login({ userId, jwt });
const openSupport = () => sdk.present();
const signOut = () => sdk.logout();
```

[`@crossbind/extension-app/page`](https://crossbind.dev/reference/js/app/)
