# @crossbind/extension-meta

Meta · App events

## Install

```sh
npx crossbind add @crossbind/extension-meta
```

```js
import meta from '@crossbind/extension-meta';

meta()
```

## Use

```js
import * as sdk from '@crossbind/extension-meta/page';

await sdk.initialize({ appId, clientToken });
await sdk.logEvent({ name: 'tutorial_completed', params: { step: 3 } });
await sdk.flush();
```

[`@crossbind/extension-app/page`](https://crossbind.dev/reference/js/app/)
