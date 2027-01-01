# @crossbind/extension-arrow-wasm

The **WebAssembly** build of the precompiled **Apache Arrow** and **Parquet** libraries, built with [crossbind](https://crossbind.dev).

> For installation and usage, see the main package: **[@crossbind/extension-arrow](https://www.npmjs.com/package/@crossbind/extension-arrow)**.

## Supported targets
- WebAssembly (`wasm32`) — single-threaded
- WebAssembly (`wasm32`) — multi-threaded (needs `SharedArrayBuffer`; serve with COOP + COEP headers)

## License
This project includes the precompiled Apache Arrow library, distributed under the [Apache License 2.0](https://github.com/apache/arrow/blob/main/LICENSE.txt).
