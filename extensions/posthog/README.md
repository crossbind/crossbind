# @crossbind/extension-posthog

PostHog · Product analytics

## Install

```sh
npx crossbind add @crossbind/extension-posthog
```

```js
import posthog from '@crossbind/extension-posthog';

posthog()
```

## Use

```js
import * as sdk from '@crossbind/extension-posthog/page';

await sdk.initialize({ token: projectToken });
await sdk.capture({ name: 'report_exported', params: { format: 'pdf' } });
```

[`@crossbind/extension-app/page`](https://crossbind.dev/reference/js/app/)
