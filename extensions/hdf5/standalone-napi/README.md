# @crossbind/extension-hdf5-standalone-napi

hdf5 for Node.js with nothing to build: prebuilt Node-API addons for macOS, Linux (glibc and musl) and Windows, on arm64 and x64. npm installs only the addon for your machine.

```bash
npm install @crossbind/extension-hdf5-standalone-napi@beta
```

The package root exports every function, class and constant of the public headers, ready once `initNative()` resolves:

```js
import * as hdf5 from '@crossbind/extension-hdf5-standalone-napi';

await hdf5.initNative();
```

Headers: `H5public.h`, `H5Apublic.h`, `H5Dpublic.h`, `H5Epublic.h`, `H5Fpublic.h`, `H5FDpublic.h`, `H5FDcore.h`, `H5Gpublic.h`, `H5Ipublic.h`, `H5Lpublic.h`, `H5Opublic.h`, `H5Ppublic.h`, `H5PLpublic.h`, `H5Rpublic.h`, `H5Spublic.h`, `H5Tpublic.h`, `H5Zpublic.h`, `H5DOpublic.h`, `H5DSpublic.h`, `H5IMpublic.h`, `H5LDpublic.h`, `H5LTpublic.h`, `H5PTpublic.h`, `H5TBpublic.h`, `hdf5_crossbind.h`.

Built with [crossbind](https://crossbind.dev) from [@crossbind/extension-hdf5](https://www.npmjs.com/package/@crossbind/extension-hdf5).
