# @crossbind/extension-appsflyer

AppsFlyer · Campaign attribution and events

## Install

```sh
npx crossbind add @crossbind/extension-appsflyer
```

```js
import appsflyer from '@crossbind/extension-appsflyer';

appsflyer()
```

## Use

```js
import * as sdk from '@crossbind/extension-appsflyer/page';

await sdk.start({ devKey, appleAppId });
await sdk.logEvent({ name: 'tutorial_complete' });
```

[`@crossbind/extension-app/page`](https://crossbind.dev/reference/js/app/)
