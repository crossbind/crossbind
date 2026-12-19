# @crossbind/extension-admob

AdMob · Interstitial ads

## Install

```sh
npx crossbind add @crossbind/extension-admob
```

```js
import admob from '@crossbind/extension-admob';

admob({ iosAppId, androidAppId })
```

## Use

```js
import * as sdk from '@crossbind/extension-admob/page';

await sdk.initialize();
await sdk.showInterstitial({ adUnitId });
```

[`@crossbind/extension-app/page`](https://crossbind.dev/reference/js/app/)
