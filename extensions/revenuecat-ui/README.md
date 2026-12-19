# @crossbind/extension-revenuecat-ui

RevenueCat UI · Paywalls and Customer Center

## Install

```sh
npx crossbind add @crossbind/extension-revenuecat-ui
```

```js
import revenuecatUi from '@crossbind/extension-revenuecat-ui';

revenuecatUi()
```

## Use

```js
import * as sdk from '@crossbind/extension-revenuecat-ui/page';

await sdk.configure({ apiKey });
const showPlans = () => sdk.presentPaywall();
const manageSubscription = () => sdk.presentCustomerCenter();
```

[`@crossbind/extension-app/page`](https://crossbind.dev/reference/js/app/)
