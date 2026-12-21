# @crossbind/extension-geotiff-standalone-napi

geotiff for Node.js with nothing to build: prebuilt Node-API addons for macOS, Linux (glibc and musl) and Windows, on arm64 and x64. npm installs only the addon for your machine.

```bash
npm install @crossbind/extension-geotiff-standalone-napi@beta
```

The package root exports every function, class and constant of the public headers, ready once `initNative()` resolves:

```js
import * as geotiff from '@crossbind/extension-geotiff-standalone-napi';

await geotiff.initNative();
```

Headers: `geotiff.h`, `geotiffio.h`, `xtiffio.h`, `geo_normalize.h`, `geokeys.h`, `geovalues.h`, `geotiff_crossbind.h`, `tiffio.h`, `tiff.h`, `tiffvers.h`, `tiffio_crossbind.h`.

Built with [crossbind](https://crossbind.dev) from [@crossbind/extension-geotiff](https://www.npmjs.com/package/@crossbind/extension-geotiff).
