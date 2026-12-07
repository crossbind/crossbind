# @crossbind/extension-cpp

C and C++ headers, as crossbind binds them through SWIG, with the settings a library gives its own.

## Install

```sh
npx crossbind add @crossbind/extension-cpp
```

That installs it with the project's package manager and lists it in `crossbind.config.js`, where it takes where the
project's headers are and what it binds:

```js
import cpp from '@crossbind/extension-cpp/crossbind.extension.js';

export default {
    extensions: [cpp({ paths: { header: ['include'] } })],
};
```

A library that ships headers brings it from its own `crossbind.extension.js`, with what SWIG needs to read them, which reaches that library's headers alone: a project that imports only its libraries' headers installs nothing.

## Use

```js
import { initNative, Matrix } from './native/matrix.h';

await initNative();
const m = new Matrix(2, 2);
```

The project's own headers bind every function and class, a library's header what the app imports of it, and a SWIG module (`.i`) beside a header what it says. [crossbind-config.md](https://github.com/crossbind/crossbind/blob/main/docs/api/crossbind-config.md#c-and-c-headers) lists every setting, and [cpp-binding-rules.md](https://github.com/crossbind/crossbind/blob/main/docs/api/cpp-binding-rules.md) what binds.

## Platforms

Every platform crossbind builds. On a Mac, `@crossbind/bridge-tools` runs SWIG and the preprocessor for every bridge but Android's, and the toolchain images run them for the rest. `crossbind doctor` checks that the bridge tools load.
