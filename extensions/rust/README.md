# @crossbind/extension-rust

Rust, as crossbind binds it: `.rs` files, the crates [`@crossbind/extension-cargo`](../cargo/README.md) declares, `cargo:` imports and cargo packages.

crossbind has it as a dependency: there is nothing to install or list.

## Use

A `.rs` file under `src/native` binds as it is. Crates come from `cargo({ … })`:

```js
import cargo from '@crossbind/extension-cargo/crossbind.extension.js';

export default {
    extensions: [cargo({ uuid: { version: '1', features: ['v4'] } })],
};
```

```js
import { initNative } from './native/native.h';
import { Uuid } from 'cargo:uuid';

await initNative();
const id = Uuid.newV4().toString();
```

[rust.md](https://github.com/crossbind/crossbind/blob/main/docs/api/rust.md#three-import-models) has the three ways to import Rust, what plain Rust maps to and the license rows.

## Platforms

Web, Android and iOS builds, and Node.js addons for Linux, macOS and Windows; `platform: 'wasi'` skips Rust. A build in a toolchain image runs Rust's tool image beside it, and iOS and macOS builds, as every build under `RUNNER=LOCAL`, use the Rust on your machine. [rust.md](https://github.com/crossbind/crossbind/blob/main/docs/api/rust.md#requirement) says what that takes.

Only crossbind's own extensions give a language, so no extension `crossbind.config.js` lists takes this one's place.
