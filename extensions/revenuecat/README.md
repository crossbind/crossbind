# @crossbind/extension-revenuecat

RevenueCat · Subscriptions and in-app purchases

## Install

```sh
npx crossbind add @crossbind/extension-revenuecat
```

```js
import revenuecat from '@crossbind/extension-revenuecat';

revenuecat()
```

## Use

```js
import * as sdk from '@crossbind/extension-revenuecat/page';

await sdk.configure({ apiKey: publicSdkKey });
const offerings = await sdk.getOfferings();
const { activeEntitlements } = await sdk.getCustomerInfo();
const stop = sdk.onCustomerInfoChanged(updateAccess, reportError);
onPageClose(stop);
```

[`@crossbind/extension-app/page`](https://crossbind.dev/reference/js/app/)
