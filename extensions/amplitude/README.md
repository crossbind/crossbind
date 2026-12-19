# @crossbind/extension-amplitude

Amplitude · Product analytics

## Install

```sh
npx crossbind add @crossbind/extension-amplitude
```

```js
import amplitude from '@crossbind/extension-amplitude';

amplitude()
```

## Use

```js
import * as sdk from '@crossbind/extension-amplitude/page';

await sdk.initialize({ apiKey });
await sdk.track({ name: 'report_exported', params: { format: 'pdf' } });
```

[`@crossbind/extension-app/page`](https://crossbind.dev/reference/js/app/)
