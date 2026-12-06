# @crossbind/extension-conan

C and C++ packages from ConanCenter, each built with the toolchain of the target it links into.

## Install

```sh
npx crossbind add @crossbind/extension-conan
```

That installs it with the project's package manager and lists it in `crossbind.config.js`, where it takes the packages
the project uses:

```js
import conan from '@crossbind/extension-conan/crossbind.extension.js';

export default {
    extensions: [conan({ zlib: '1.3.2' })],
};
```

A library may declare Conan packages too. The build takes each package once: at the version the project declares, else
at the highest one declared, while their options agree.

## Use

```js
import { initNative, zlibVersion } from 'conan:zlib/zlib.h';

await initNative();
zlibVersion(); // '1.3.2'
```

A build installs the packages for each of its targets with crossbind's compilers and flags, and writes the versions it took to `conan.lock`. [conan.md](https://github.com/crossbind/crossbind/blob/main/docs/api/conan.md#declare-then-import) has the options a package takes, what a build does and the license rows.

## Platforms

Web, Android and iOS builds, and Node.js addons for Linux, macOS and Windows. The toolchain images carry Conan; iOS and macOS packages build on your Mac, with the Conan on its `PATH`. [conan.md](https://github.com/crossbind/crossbind/blob/main/docs/api/conan.md#requirement) says which Conan that takes. No WASI: Conan has no WASI target, so `crossbind build -p wasi` stops while conan is listed.
