# @crossbind/extension-share

Share · System share sheet

## Install

```sh
npx crossbind add @crossbind/extension-share
```

```js
import share from '@crossbind/extension-share';

share()
```

## Use

```js
import * as sdk from '@crossbind/extension-share/page';

await sdk.share({ text: 'https://crossbind.dev', title: 'Share this link' });
```

[`@crossbind/extension-app/page`](https://crossbind.dev/reference/js/app/)
