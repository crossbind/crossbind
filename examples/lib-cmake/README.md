# @crossbind/example-lib-cmake
**crossbind sample library: simple cmake library**  

<a href="https://www.npmjs.com/package/@crossbind/example-lib-cmake">
    <img alt="NPM version" src="https://img.shields.io/npm/v/@crossbind/example-lib-cmake/beta?style=for-the-badge" />
</a>
<a href="https://github.com/crossbind/crossbind/blob/main/LICENSE">
    <img alt="License" src="https://img.shields.io/github/license/crossbind/crossbind?style=for-the-badge" />
</a>

## Integration
Add it with crossbind, which installs the package and lists it in `crossbind.config.js`:

```sh
npx crossbind add @crossbind/example-lib-cmake@beta
```

```diff
+import libCmake from '@crossbind/example-lib-cmake/crossbind.extension.js';

export default {
    extensions: [
+        libCmake(),
    ],
    paths: {
        config: import.meta.url,
    },
};
```

It brings cpp, `@crossbind/extension-cpp`, which its headers need.

## Usage
The package ships its sources, so its headers are for your app's C++: JavaScript reaches the library through the app's
own native code, as `Native.sample()` below.

### Usage in C++ Code
```diff
+#include <crossbind-lib-samplebasic-cmake/samplebasiccmake.h>

std::string Native::sample() {
+    return SampleBasicCmake::sample();
}

```
