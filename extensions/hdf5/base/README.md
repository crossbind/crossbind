# @crossbind/extension-hdf5
**HDF5, prebuilt with crossbind for JavaScript, WebAssembly and React Native projects.**

<a href="https://www.npmjs.com/package/@crossbind/extension-hdf5">
    <img alt="NPM version" src="https://img.shields.io/npm/v/@crossbind/extension-hdf5/beta?style=for-the-badge" />
</a>

> Use it with **[crossbind](https://crossbind.dev)**, which lets JavaScript, TypeScript, Node.js and React Native code import C and C++ headers.

## Use it from JavaScript
`crossbind add` installs the library and the packages for the platforms you name:

```sh
npx crossbind add @crossbind/extension-hdf5@beta -p wasm
```

```js
import hdf5 from '@crossbind/extension-hdf5';

export default {
    extensions: [hdf5()],
    platforms: ['wasm'],
};
```

Import a function from the header that declares it. `hdf5.h` itself declares none: it only includes the others.

```js
import { initNative, H5Fopen, H5Fclose, H5F_ACC_RDONLY } from '@crossbind/extension-hdf5/H5Fpublic.h';
import { H5LTread_dataset_double } from '@crossbind/extension-hdf5/H5LTpublic.h';
```

HDF5's types and property list classes are C macros over variables, which JavaScript cannot read:

- `H5LTtext_to_dtype('H5T_NATIVE_INT', H5LT_lang_t.H5LT_DDL)`, from `H5LTpublic.h`, gives a type by its name. Close it with `H5Tclose`.
- `hdf5_crossbind.h` has a function for each class, its name with `_ID`: `H5Pcreate(H5P_DATASET_CREATE_ID())`.

Identifiers (`hid_t`) are `BigInt`s. The `_async` functions are left out.

For Node.js, [`@crossbind/extension-hdf5-standalone-napi`](https://www.npmjs.com/package/@crossbind/extension-hdf5-standalone-napi) has all of this with nothing to build.

Your own C++ can use HDF5 too: include `hdf5.h` in your headers.

## Use it with GDAL
GDAL reads HDF5 with it, where a project asks for that:

```js
import gdal from '@crossbind/extension-gdal';

export default {
    extensions: [gdal({ features: ['hdf5'] })],
    platforms: ['wasm'],
};
```

The project installs HDF5's package for each platform it builds beside GDAL's, here `@crossbind/extension-hdf5-wasm`:

```sh
npm install -D @crossbind/extension-hdf5-wasm@beta
```

The first build compiles GDAL with it in your project; later ones reuse that.

## What this build includes
- HDF5's C library and its high-level library, `hdf5_hl`. The C++, Fortran and Java ones and the command-line tools are left out.
- GZIP (deflate) compression with crossbind's own zlib package, and the filters HDF5 has itself: shuffle, Fletcher32, N-bit and scale-offset. SZIP is left out.
- No threads: HDF5 starts none, and calls from several threads need a lock of your own. GDAL has one.

## Supported platforms
This is the main package; the binaries ship in one package per platform:

- **WebAssembly**, [`@crossbind/extension-hdf5-wasm`](https://www.npmjs.com/package/@crossbind/extension-hdf5-wasm): `wasm32`; single-threaded and multi-threaded.
- **Android**, [`@crossbind/extension-hdf5-android`](https://www.npmjs.com/package/@crossbind/extension-hdf5-android): `arm64-v8a` (64-bit ARM), `armeabi-v7a` (32-bit ARM, for TVs), `x86_64` (emulator).
- **iOS**, [`@crossbind/extension-hdf5-ios`](https://www.npmjs.com/package/@crossbind/extension-hdf5-ios): device (`arm64`), simulator (`arm64`).
- **macOS**, [`@crossbind/extension-hdf5-darwin`](https://www.npmjs.com/package/@crossbind/extension-hdf5-darwin): `arm64` (Apple silicon), `x64` (Intel).
- **Linux**, [`@crossbind/extension-hdf5-linux`](https://www.npmjs.com/package/@crossbind/extension-hdf5-linux): `x64`, `arm64`; glibc 2.28 or later.
- **Linux (musl)**, [`@crossbind/extension-hdf5-linuxmusl`](https://www.npmjs.com/package/@crossbind/extension-hdf5-linuxmusl): `x64`, `arm64`; musl 1.2.5 or later (Alpine 3.21 and later).
- **Windows**, [`@crossbind/extension-hdf5-win32`](https://www.npmjs.com/package/@crossbind/extension-hdf5-win32): `x64`, `arm64`; Windows 10 or later.
- **WASI library**, [`@crossbind/extension-hdf5-wasi`](https://www.npmjs.com/package/@crossbind/extension-hdf5-wasi): `wasm32-wasip3`; single-threaded.
- **Node.js, ready-made**, [`@crossbind/extension-hdf5-standalone-napi`](https://www.npmjs.com/package/@crossbind/extension-hdf5-standalone-napi): prebuilt addons for macOS, Linux (glibc and musl) and Windows, `arm64` and `x64`: nothing to build.

## License
This project includes the precompiled HDF5 library, which is distributed under the [BSD 3-Clause License](https://github.com/HDFGroup/hdf5/blob/develop/LICENSE). The platform packages carry the license of uthash, which HDF5 has a copy of, in `dist/licenses/`.

HDF5 Homepage: [https://www.hdfgroup.org/solutions/hdf5/](https://www.hdfgroup.org/solutions/hdf5/)
