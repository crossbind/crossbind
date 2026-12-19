# @crossbind/extension-branch

Branch · Referral links

## Install

```sh
npx crossbind add @crossbind/extension-branch
```

```js
import branch from '@crossbind/extension-branch';

branch()
```

## Use

```js
import * as sdk from '@crossbind/extension-branch/page';

const referral = await sdk.initialize({ key });
const onReferralLink = (url) => sdk.handleUrl({ url });
await sdk.setIdentity({ userId });
```

[`@crossbind/extension-app/page`](https://crossbind.dev/reference/js/app/)
