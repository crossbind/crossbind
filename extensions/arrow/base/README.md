# @crossbind/extension-arrow
**Apache Arrow and Parquet, prebuilt with crossbind for JavaScript, WebAssembly and React Native projects.**

<a href="https://www.npmjs.com/package/@crossbind/extension-arrow">
    <img alt="NPM version" src="https://img.shields.io/npm/v/@crossbind/extension-arrow/beta?style=for-the-badge" />
</a>

> Use it with **[crossbind](https://crossbind.dev)**, which lets JavaScript, TypeScript, Node.js and React Native code import C and C++ headers.

GDAL reads and writes Parquet with it, where a project asks for that:

```js
import gdal from '@crossbind/extension-gdal';

export default {
    extensions: [gdal({ features: ['parquet'] })],
    platforms: ['wasm'],
};
```

The project installs Arrow's package for each platform it builds beside GDAL's, here `@crossbind/extension-arrow-wasm`:

```sh
npm install -D @crossbind/extension-arrow-wasm@beta
```

The first build compiles GDAL with it in your project; later ones reuse that.

Your own C++ can use Arrow too: add `arrow()` to `extensions` and include its headers in yours. Its headers do not import into JavaScript by themselves.

## What this build includes
- Arrow's C++ library with its IPC and filesystem parts, and Parquet. Its compute, dataset and Flight parts are left out.
- Snappy, GZIP, Zstandard, Brotli and LZ4. zlib and Zstandard are crossbind's own packages; Arrow builds the others, with Thrift, simdjson and uriparser, at the versions it pins.
- On the web and WASI Arrow starts no threads of its own, in the web build with threads too.

## Supported platforms
This is the main package; the binaries ship in one package per platform:

- **WebAssembly**, [`@crossbind/extension-arrow-wasm`](https://www.npmjs.com/package/@crossbind/extension-arrow-wasm): `wasm32`; single-threaded and multi-threaded.
- **Android**, [`@crossbind/extension-arrow-android`](https://www.npmjs.com/package/@crossbind/extension-arrow-android): `arm64-v8a` (64-bit ARM), `armeabi-v7a` (32-bit ARM, for TVs), `x86_64` (emulator).
- **iOS**, [`@crossbind/extension-arrow-ios`](https://www.npmjs.com/package/@crossbind/extension-arrow-ios): device (`arm64`), simulator (`arm64`).
- **macOS**, [`@crossbind/extension-arrow-darwin`](https://www.npmjs.com/package/@crossbind/extension-arrow-darwin): `arm64` (Apple silicon), `x64` (Intel).
- **Linux**, [`@crossbind/extension-arrow-linux`](https://www.npmjs.com/package/@crossbind/extension-arrow-linux): `x64`, `arm64`; glibc 2.28 or later.
- **Linux (musl)**, [`@crossbind/extension-arrow-linuxmusl`](https://www.npmjs.com/package/@crossbind/extension-arrow-linuxmusl): `x64`, `arm64`; musl 1.2.5 or later (Alpine 3.21 and later).
- **Windows**, [`@crossbind/extension-arrow-win32`](https://www.npmjs.com/package/@crossbind/extension-arrow-win32): `x64`, `arm64`; Windows 10 or later.
- **WASI library**, [`@crossbind/extension-arrow-wasi`](https://www.npmjs.com/package/@crossbind/extension-arrow-wasi): `wasm32-wasip3`; single-threaded.

## License
This project includes the precompiled Apache Arrow library, which is distributed under the [Apache License 2.0](https://github.com/apache/arrow/blob/main/LICENSE.txt). The platform packages carry the licenses of the libraries Arrow builds into itself in `dist/licenses/`.

Apache Arrow Homepage: [https://arrow.apache.org/](https://arrow.apache.org/)
