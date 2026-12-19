# @crossbind/extension-mixpanel

Mixpanel · Event analytics

## Install

```sh
npx crossbind add @crossbind/extension-mixpanel
```

```js
import mixpanel from '@crossbind/extension-mixpanel';

mixpanel()
```

## Use

```js
import * as sdk from '@crossbind/extension-mixpanel/page';

await sdk.initialize({ token: projectToken });
await sdk.track({ name: 'report_exported', params: { format: 'pdf' } });
```

[`@crossbind/extension-app/page`](https://crossbind.dev/reference/js/app/)
