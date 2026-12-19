# @crossbind/extension-adapty

Adapty · Paywalls and subscriptions

## Install

```sh
npx crossbind add @crossbind/extension-adapty
```

```js
import adapty from '@crossbind/extension-adapty';

adapty()
```

## Use

```js
import * as sdk from '@crossbind/extension-adapty/page';

await sdk.configure({ apiKey, appUserId });
const products = await sdk.getProducts({ placementId: 'welcome' });
async function onBuy(productId) {
    const profile = await sdk.purchase({ placementId: 'welcome', productId });
    return profile.activeAccessLevels;
}
const restore = () => sdk.restorePurchases();
```

[`@crossbind/extension-app/page`](https://crossbind.dev/reference/js/app/)
