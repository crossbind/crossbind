# @crossbind/extension-stripe

Stripe · PaymentSheet checkout

## Install

```sh
npx crossbind add @crossbind/extension-stripe
```

```js
import stripe from '@crossbind/extension-stripe';

stripe()
```

## Use

```js
import * as sdk from '@crossbind/extension-stripe/page';

await sdk.initialize({ publishableKey });
const result = await sdk.presentPaymentSheet({ clientSecret, merchantName });
```

[`@crossbind/extension-app/page`](https://crossbind.dev/reference/js/app/)
