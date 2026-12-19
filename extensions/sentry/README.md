# @crossbind/extension-sentry

Sentry · Error reporting

## Install

```sh
npx crossbind add @crossbind/extension-sentry
```

```js
import sentry from '@crossbind/extension-sentry';

sentry()
```

## Use

```js
import * as sdk from '@crossbind/extension-sentry/page';

await sdk.initialize({ dsn });
await sdk.captureMessage({ message: 'Image decoder failed' });
```

[`@crossbind/extension-app/page`](https://crossbind.dev/reference/js/app/)
