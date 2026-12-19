# @crossbind/extension-mapbox

Mapbox · Interactive maps

## Install

```sh
npx crossbind add @crossbind/extension-mapbox
```

```js
import mapbox from '@crossbind/extension-mapbox';

mapbox()
```

## Use

```js
import * as sdk from '@crossbind/extension-mapbox/page';

const map = await sdk.createMap({
    accessToken, container: 'map', style: 'mapbox://styles/mapbox/streets-v12',
    center: [28.98, 41.01], zoom: 12,
});
const close = () => map.remove();
```

[`@crossbind/extension-app/page`](https://crossbind.dev/reference/js/app/)
