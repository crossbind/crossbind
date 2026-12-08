# @crossbind/extension-zlib
**The zlib library, prebuilt with crossbind for JavaScript, WebAssembly and React Native projects.**

<a href="https://www.npmjs.com/package/@crossbind/extension-zlib">
    <img alt="NPM version" src="https://img.shields.io/npm/v/@crossbind/extension-zlib/beta?style=for-the-badge" />
</a>
<a href="https://zlib.net/">
    <img src="https://img.shields.io/badge/dynamic/json?url=https%3A%2F%2Fregistry.npmjs.org%2F%40crossbind%2Fport-zlib%2Fbeta&query=%24.nativeVersion&style=for-the-badge&label=zlib" />
</a>
<a href="https://zlib.net/zlib_license.html">
    <img alt="License" src="https://img.shields.io/badge/dynamic/json?url=https%3A%2F%2Fregistry.npmjs.org%2F%40crossbind%2Fport-zlib%2Fbeta&query=%24.license&style=for-the-badge&label=license" />
</a>

> Use it with **[crossbind](https://crossbind.dev)**, which lets JavaScript, TypeScript, Node.js and React Native code import C and C++ headers.

## See it run
Three apps on **[crossbind.dev/extensions/zlib](https://crossbind.dev/extensions/zlib/#apps)** run this package in your browser, on the same generated data every time:

- **Seekable gzip.** Gzips a generated 16,000,000-byte log to 3,001,352 B and indexes it in one pass, the technique of zlib's own `examples/zran.c`. Reading line 123,456 then decompresses 864,773 B instead of the 7,901,183 B before it.
- **PNG squeezer.** Filters a PNG's rows again and deflates them at level 9, copying every other chunk as it was. The sample chart goes from 17,191 B to 4,989 B, and both zlib and the browser's own PNG decoder confirm the pixels are unchanged.
- **ZIP inspector.** Reads a ZIP's central directory, inflates one entry with raw deflate and checks every CRC-32, as `unzip -t` does. A .docx, .xlsx, .epub or .jar opens the same way.

Their C++ wrappers are in [`landing/demos/lib-zlib`](https://github.com/crossbind/crossbind/tree/main/landing/demos/lib-zlib).

## Integration
`crossbind add` installs the main package with the platform builds the project needs, the web, Android and iOS unless `-p` names others, and lists the library in `crossbind.config.js`; each build links the one for its target:

```sh
npx crossbind add @crossbind/extension-zlib@beta
```

```diff
+import zlib from '@crossbind/extension-zlib/crossbind.extension.js';

export default {
+    extensions: [zlib()],
    paths: {
        config: import.meta.url,
    }
};
```

It brings cpp, `@crossbind/extension-cpp`, which its headers and the wrapper below need.

A Node.js addon (`crossbind build -e node`) links the desktop build of its platform instead: `@crossbind/extension-zlib-darwin`, `-linux`, `-linuxmusl` (Alpine and other musl systems) or `-win32`. `npx crossbind add @crossbind/extension-zlib@beta -p darwin,linux,linuxmusl,win32` installs them.

## Usage
crossbind binds your C++ headers to JavaScript, so the usual pattern is a small wrapper around the library. This one compresses and decompresses in one call. Put it in your project's native folder (`src/native/` by default):

```cpp
// src/native/zlib_codec.h
#pragma once

#include <zlib.h>

#include <stdexcept>
#include <string>

// One-shot zlib: compress2 and uncompress, in the zlib format (RFC 1950). Bytes cross the binding as
// a byte string: one UTF-16 code unit (0-255) per byte.
class Zlib {
public:
    static std::string version() { return zlibVersion(); }

    static std::u16string compress(const std::string& text, int level) {
        uLongf size = compressBound(static_cast<uLong>(text.size()));
        std::string out(size, '\0');
        const int status = compress2(reinterpret_cast<Bytef*>(&out[0]), &size, reinterpret_cast<const Bytef*>(text.data()), static_cast<uLong>(text.size()), level);
        if (status != Z_OK) throw std::runtime_error(status == Z_STREAM_ERROR ? "level must be between -1 and 9" : zError(status));
        std::u16string bytes(size, u'\0');
        for (uLongf i = 0; i < size; ++i) bytes[i] = static_cast<unsigned char>(out[i]);
        return bytes;
    }

    // The zlib format does not record the original size, so the caller keeps it next to the data.
    static std::string decompress(const std::u16string& bytes, int originalSize) {
        if (originalSize < 0 || originalSize > (256 << 20)) throw std::invalid_argument("originalSize must be between 0 and 256 MiB");
        std::string in(bytes.size(), '\0');
        for (size_t i = 0; i < bytes.size(); ++i) {
            if (bytes[i] > 0xFF) throw std::invalid_argument("not a byte string");
            in[i] = static_cast<char>(bytes[i]);
        }
        std::string out(static_cast<size_t>(originalSize), '\0');
        uLongf size = static_cast<uLongf>(out.size());
        const int status = uncompress(reinterpret_cast<Bytef*>(&out[0]), &size, reinterpret_cast<const Bytef*>(in.data()), static_cast<uLong>(in.size()));
        if (status == Z_BUF_ERROR) throw std::runtime_error("the data is larger than originalSize");
        if (status != Z_OK) throw std::runtime_error(status == Z_DATA_ERROR ? "corrupt or incomplete zlib data" : zError(status));
        out.resize(size);
        return out;
    }
};
```

Then call it from JavaScript:

```js
import { initNative, Zlib } from './native/zlib_codec.h';

await initNative();
const text = 'crossbind '.repeat(100);
const packed = await Zlib.compress(text, 9);
const bytes = Uint8Array.from(packed, (c) => c.charCodeAt(0));
console.log(await Zlib.version(), bytes.length, [...bytes.slice(0, 2)].map((b) => b.toString(16)).join(' ')); // 1.4 27 78 da
console.log((await Zlib.decompress(packed, text.length)) === text); // true
```

- Binary data crosses the binding as a string with one UTF-16 code unit (0-255) per byte, which is why `compress` returns `std::u16string`. `Uint8Array.from(packed, (c) => c.charCodeAt(0))` turns it into bytes.
- `compress2` writes the zlib format (RFC 1950): the bytes Python's `zlib.decompress` and the browser's `DecompressionStream('deflate')` read.
- The zlib format does not store the original size, so `decompress` takes it from the caller and refuses anything above 256 MiB. When the size is not known, loop over `inflate()` instead, as the gzip examples below do.
- For files, pass paths instead of bytes: mount the file into the module's filesystem (`autoMountFiles`) and read it in C++ with `fopen`. The three apps above work that way.

### More examples
Each one runs in your browser on [crossbind.dev/extensions/zlib](https://crossbind.dev/extensions/zlib/#examples), next to the code shown there:

- [Write a .gz that remembers its file name](https://crossbind.dev/extensions/zlib/#02-gzip): `deflateInit2` with windowBits 15 + 16 for gzip, `deflateSetHeader` for the name and date, `inflateGetHeader` to read them back.
- [Stream a file through gzip](https://crossbind.dev/extensions/zlib/#03-stream): the `deflate()` and `inflate()` loops of zlib's `zpipe.c`, file to file in 64 KB steps, reading every member of a concatenated .gz.
- [Compress small messages with a preset dictionary](https://crossbind.dev/extensions/zlib/#04-dictionary): raw deflate with `deflateSetDictionary` and `inflateSetDictionary`; a 59-byte message goes from 59 B to 11 B.
- [Checksum data in pieces](https://crossbind.dev/extensions/zlib/#05-checksum): `crc32` and `adler32` as running values, and `crc32_combine` and `adler32_combine` to join pieces checksummed separately.

Setup for every platform: [crossbind.dev/extensions/zlib](https://crossbind.dev/extensions/zlib/#install). The same page has [a gzip command-line program](https://crossbind.dev/extensions/zlib/#wasi-program) built with `crossbind build -p wasi -e wasi`.

## What this build includes
- zlib 1.4 from the release tarball, pinned by SHA-256, built with zlib's own CMake options at their defaults apart from `ZLIB_BUILD_TESTING=OFF` and the library type: static on every platform. On Android the archive is position-independent and goes into the libraries that use it, because the app process already holds the system's own `libz.so`, which would shadow a shared build. Its symbols are hidden there, so every library that links it keeps its copy private and calls its own.
- The stock `zlib.h` and `zconf.h`, unchanged. The examples and apps here use `deflateSetHeader`, `inflateGetHeader`, `deflateSetDictionary`, `inflatePrime`, `crc32_combine` and, in the WASI program, the `gz*` file functions.
- No `contrib/minizip` (`ZLIB_BUILD_MINIZIP` is off by default) and none of the programs in zlib's `examples/`, such as `zran.c`. The ZIP inspector and the seekable gzip app bring their own code for those jobs.
- Every compressed byte the examples and apps above produce is identical to what stock zlib 1.4, built natively from the same tarball, produces, except the operating-system byte in a gzip header: zlib writes 3 (Unix) in the WebAssembly and WASI builds, and its `zutil.h` writes 19 wherever `__APPLE__` is defined, which includes iOS. Set the byte with `deflateSetHeader` when files must match across platforms.

## Supported platforms
This is the main package; the binaries ship in one package per platform:

- **WebAssembly**, [`@crossbind/extension-zlib-wasm`](https://www.npmjs.com/package/@crossbind/extension-zlib-wasm): `wasm32`; single-threaded and multi-threaded.
- **Android**, [`@crossbind/extension-zlib-android`](https://www.npmjs.com/package/@crossbind/extension-zlib-android): `arm64-v8a` (64-bit ARM), `x86_64` (emulator).
- **iOS**, [`@crossbind/extension-zlib-ios`](https://www.npmjs.com/package/@crossbind/extension-zlib-ios): device (`arm64`), simulator (`arm64`).
- **macOS**, [`@crossbind/extension-zlib-darwin`](https://www.npmjs.com/package/@crossbind/extension-zlib-darwin): `arm64` (Apple silicon), `x64` (Intel); native Node.js addons.
- **Linux**, [`@crossbind/extension-zlib-linux`](https://www.npmjs.com/package/@crossbind/extension-zlib-linux): `x64`, `arm64`; glibc 2.28 or later, native Node.js addons.
- **Linux (musl)**, [`@crossbind/extension-zlib-linuxmusl`](https://www.npmjs.com/package/@crossbind/extension-zlib-linuxmusl): `x64`, `arm64`; musl 1.2.5 or later (Alpine 3.21 and later), native Node.js addons.
- **Windows**, [`@crossbind/extension-zlib-win32`](https://www.npmjs.com/package/@crossbind/extension-zlib-win32): `x64`, `arm64`; Windows 10 or later, native Node.js addons.
- **WASI library**, [`@crossbind/extension-zlib-wasi`](https://www.npmjs.com/package/@crossbind/extension-zlib-wasi): `wasm32-wasip3`; single-threaded.
- **Node.js, ready-made**, [`@crossbind/extension-zlib-standalone-napi`](https://www.npmjs.com/package/@crossbind/extension-zlib-standalone-napi): prebuilt addons for macOS, Linux (glibc and musl) and Windows, `arm64` and `x64`: nothing to build.

## License
This project includes the precompiled zlib library, which is distributed under the [zlib License](https://zlib.net/zlib_license.html).

zlib Homepage: [https://zlib.net/](https://zlib.net/)
