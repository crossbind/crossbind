# @crossbind/extension-adjust

Adjust · Campaign attribution

## Install

```sh
npx crossbind add @crossbind/extension-adjust
```

```js
import adjust from '@crossbind/extension-adjust';

adjust()
```

## Use

```js
import * as sdk from '@crossbind/extension-adjust/page';

await sdk.initialize({ appToken, sandbox: true });
await sdk.trackEvent({ eventToken });
```

[`@crossbind/extension-app/page`](https://crossbind.dev/reference/js/app/)
