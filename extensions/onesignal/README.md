# @crossbind/extension-onesignal

OneSignal · Push notifications

## Install

```sh
npx crossbind add @crossbind/extension-onesignal
```

```js
import onesignal from '@crossbind/extension-onesignal';

onesignal({ environment: 'development' })
```

## Use

```js
import * as sdk from '@crossbind/extension-onesignal/page';

await sdk.initialize({ appId });
const allowed = await sdk.requestPermission();
```

[`@crossbind/extension-app/page`](https://crossbind.dev/reference/js/app/)
