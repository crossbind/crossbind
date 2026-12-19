# @crossbind/extension-superwall

Superwall · Paywall placements

## Install

```sh
npx crossbind add @crossbind/extension-superwall
```

```js
import superwall from '@crossbind/extension-superwall';

superwall()
```

## Use

```js
import * as sdk from '@crossbind/extension-superwall/page';

await sdk.configure({ apiKey });
await sdk.register({ placement: 'campaign_trigger' });
```

[`@crossbind/extension-app/page`](https://crossbind.dev/reference/js/app/)
