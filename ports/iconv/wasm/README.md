# @crossbind/extension-iconv-wasm

The **WebAssembly** build of the precompiled **libiconv** library, built with [crossbind](https://crossbind.dev).

> For installation and usage, see the main package: **[@crossbind/extension-iconv](https://www.npmjs.com/package/@crossbind/extension-iconv)**.

## Supported targets
- WebAssembly (`wasm32`) — single-threaded
- WebAssembly (`wasm32`) — multi-threaded (needs `SharedArrayBuffer`; serve with COOP + COEP headers)

## License
This project includes the precompiled libiconv library, distributed under the [LGPL License](https://spdx.org/licenses/LGPL-2.1-or-later.html).
