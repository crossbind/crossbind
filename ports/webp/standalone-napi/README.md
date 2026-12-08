# @crossbind/extension-webp-standalone-napi

webp for Node.js with nothing to build: prebuilt Node-API addons for macOS, Linux (glibc and musl) and Windows, on arm64 and x64. npm installs only the addon for your machine.

```bash
npm install @crossbind/extension-webp-standalone-napi@beta
```

The package root exports every function, class and constant of the public headers, ready once `initNative()` resolves:

```js
import * as webp from '@crossbind/extension-webp-standalone-napi';

await webp.initNative();
```

Headers: `webp/decode.h`, `webp/encode.h`, `webp/types.h`.

Built with [crossbind](https://crossbind.dev) from [@crossbind/extension-webp](https://www.npmjs.com/package/@crossbind/extension-webp).
