# @crossbind/extension-livekit

LiveKit · Audio and video rooms

## Install

```sh
npx crossbind add @crossbind/extension-livekit
```

```js
import livekit from '@crossbind/extension-livekit';

livekit()
```

## Use

```js
import * as sdk from '@crossbind/extension-livekit/page';

const room = await sdk.connect({ url, token });
const leave = () => room.disconnect();
```

[`@crossbind/extension-app/page`](https://crossbind.dev/reference/js/app/)
