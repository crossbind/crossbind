# @crossbind/extension-applovin-max

AppLovin MAX · Interstitial ads

## Install

```sh
npx crossbind add @crossbind/extension-applovin-max
```

```js
import applovinMax from '@crossbind/extension-applovin-max';

applovinMax()
```

## Use

```js
import * as sdk from '@crossbind/extension-applovin-max/page';

await sdk.initialize({ sdkKey });
const showAd = () => sdk.showInterstitial({ adUnitId });
```

[`@crossbind/extension-app/page`](https://crossbind.dev/reference/js/app/)
