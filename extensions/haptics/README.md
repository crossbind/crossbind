# @crossbind/extension-haptics

Haptics · Touch feedback

## Install

```sh
npx crossbind add @crossbind/extension-haptics
```

```js
import haptics from '@crossbind/extension-haptics';

haptics()
```

## Use

```js
import * as sdk from '@crossbind/extension-haptics/page';

await sdk.impact({ style: 'light' });
```

[`@crossbind/extension-app/page`](https://crossbind.dev/reference/js/app/)
