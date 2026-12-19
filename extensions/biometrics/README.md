# @crossbind/extension-biometrics

Biometrics · Device authentication

## Install

```sh
npx crossbind add @crossbind/extension-biometrics
```

```js
import biometrics from '@crossbind/extension-biometrics';

biometrics({ faceIdUsage: 'Unlock your notes' })
```

## Use

```js
import * as sdk from '@crossbind/extension-biometrics/page';

if (await sdk.isAvailable()) {
    const confirmed = await sdk.authenticate({ reason: 'Unlock your notes' });
}
```

[`@crossbind/extension-app/page`](https://crossbind.dev/reference/js/app/)
