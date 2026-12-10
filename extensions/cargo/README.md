# @crossbind/extension-cargo

Crates from crates.io, which a project's Rust uses and imports with the `cargo:` prefix, as `cargo:uuid`.

## Install

```sh
npx crossbind add @crossbind/extension-cargo
```

That installs it with the project's package manager and lists it in `crossbind.config.js`, where it takes the crates
the project uses:

```js
import cargo from '@crossbind/extension-cargo/crossbind.extension.js';

export default {
    extensions: [cargo({ uuid: { version: '1', features: ['v4'] }, geo: '0.29' })],
};
```

## Use

```js
import { initNative } from './native/native.h';
import { Uuid } from 'cargo:uuid';

await initNative();
const id = Uuid.newV4().toString();
```

A crate takes a version as text, as Cargo.toml does (`'0.10'`, never `0.1`), or `{ version, features, defaultFeatures }`. A library may declare crates too: the build takes each crate once, at the version the project declares, else the highest one caret meets, with every feature any of them turns on. [The guide](https://crossbind.dev/guide/rust/) has the three ways to import Rust, and [the reference](https://crossbind.dev/reference/extension-options/rust/#licenses) the license rows.
