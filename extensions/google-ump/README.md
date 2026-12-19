# @crossbind/extension-google-ump

Google UMP · Advertising consent

## Install

```sh
npx crossbind add @crossbind/extension-google-ump
```

```js
import googleUmp from '@crossbind/extension-google-ump';

googleUmp({ iosAppId, androidAppId })
// With the AdMob extension supplying the app IDs, use googleUmp({ useAdMob: true }).
```

## Use

```js
import * as sdk from '@crossbind/extension-google-ump/page';

const status = await sdk.requestConsent({ underAgeOfConsent });
if (status.canRequestAds) await loadAds();
if (status.privacyOptionsRequired) showPrivacyButton(() => sdk.showPrivacyOptions());
```

[`@crossbind/extension-app/page`](https://crossbind.dev/reference/js/app/)
