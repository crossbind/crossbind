# @crossbind/example-lib-source
**crossbind sample library: simple source library**  

<a href="https://www.npmjs.com/package/@crossbind/example-lib-source">
    <img alt="NPM version" src="https://img.shields.io/npm/v/@crossbind/example-lib-source/beta?style=for-the-badge" />
</a>
<a href="https://github.com/crossbind/crossbind/blob/main/LICENSE">
    <img alt="License" src="https://img.shields.io/github/license/crossbind/crossbind?style=for-the-badge" />
</a>

## Integration
Add it with crossbind, which installs the package and lists it in `crossbind.config.js`:

```sh
npx crossbind add @crossbind/example-lib-source@beta
```

```diff
+import libSource from '@crossbind/example-lib-source/crossbind.extension.js';

export default {
    extensions: [
+        libSource(),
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
+#include <crossbind-lib-samplebasic/samplebasic.h>

std::string Native::sample() {
+    return SampleBasic::sample();
}

```
