# @crossbind/extension-geos
**The GEOS geometry library, prebuilt with crossbind for JavaScript, WebAssembly and React Native projects.**

<a href="https://www.npmjs.com/package/@crossbind/extension-geos">
    <img alt="NPM version" src="https://img.shields.io/npm/v/@crossbind/extension-geos/beta?style=for-the-badge" />
</a>
<a href="https://github.com/libgeos/geos">
    <img src="https://img.shields.io/badge/dynamic/json?url=https%3A%2F%2Fregistry.npmjs.org%2F%40crossbind%2Fport-geos%2Fbeta&query=%24.nativeVersion&style=for-the-badge&label=Geos" />
</a>
<a href="https://github.com/libgeos/geos/blob/main/COPYING">
    <img alt="License" src="https://img.shields.io/badge/dynamic/json?url=https%3A%2F%2Fregistry.npmjs.org%2F%40crossbind%2Fport-geos%2Fbeta&query=%24.license&style=for-the-badge&label=license" />
</a>

> Use it with **[crossbind](https://crossbind.dev)**, which lets JavaScript, TypeScript, Node.js and React Native code import C and C++ headers.

## See it run
Three apps on **[crossbind.dev/extensions/geos](https://crossbind.dev/extensions/geos/#apps)** run this package in your browser:

- **Geometry lab.** Fifteen GEOS operations on shapes you type as WKT, drawn over their inputs next to the DE-9IM matrix of how the shapes relate. A river crossing a park with a pond keeps 51.77 units of its length inside the park, and the two relate as `1F20F1102`.
- **Validity doctor.** Seven broken polygons, what GEOS finds wrong and where, and both of its repair methods side by side. A hole that leaks out of its shell repairs to 150 square units with the linework method and to 75 with the structure method.
- **Coverage simplifier.** A generated map of 36 regions simplified at tolerance 2. One region at a time, 356.917 square units of gaps and 186.433 of overlaps open between neighbours; simplified as one coverage, none do.

Their C++ wrappers are in [`landing/demos/lib-geos`](https://github.com/crossbind/crossbind/tree/main/landing/demos/lib-geos).

## Integration
`crossbind add` installs the main package with the platform builds the project needs, the web, Android and iOS unless `-p` names others, and lists the library in `crossbind.config.js`; each build links the one for its target:

```sh
npx crossbind add @crossbind/extension-geos@beta
```

```diff
+import geos from '@crossbind/extension-geos/crossbind.extension.js';

export default {
+    extensions: [geos()],
    paths: {
        config: import.meta.url,
    }
};
```

It brings cpp, `@crossbind/extension-cpp`, which its headers and the wrapper below need.

A Node.js addon (`crossbind build -e node`) links the desktop build of its platform instead: `@crossbind/extension-geos-darwin`, `-linux`, `-linuxmusl` (Alpine and other musl systems) or `-win32`. `npx crossbind add @crossbind/extension-geos@beta -p darwin,linux,linuxmusl,win32` installs them.

## Usage
crossbind binds your C++ headers to JavaScript, so the usual pattern is a small wrapper around the library. This one runs GEOS overlays on shapes written as WKT, through GEOS's reentrant C API. Put it in your project's native folder (`src/native/` by default):

```cpp
// src/native/overlay.h
#pragma once

#include <geos_c.h>

#include <memory>
#include <stdexcept>
#include <string>

// Overlay of two geometries written as WKT. Every result is normalised, so the same shape always
// prints the same WKT whatever order its vertices came in.
class Overlay {
public:
    static std::string version() { return GEOSversion(); }

    static std::string intersection(const std::string& a, const std::string& b) { return apply(GEOSIntersection_r, a, b); }
    static std::string unite(const std::string& a, const std::string& b) { return apply(GEOSUnion_r, a, b); }
    static std::string difference(const std::string& a, const std::string& b) { return apply(GEOSDifference_r, a, b); }

    static double area(const std::string& wkt) {
        Session geos;
        double value = 0;
        if (!GEOSArea_r(geos.context, geos.read(wkt).get(), &value)) geos.fail();
        return value;
    }

private:
    using Operation = GEOSGeometry* (*)(GEOSContextHandle_t, const GEOSGeometry*, const GEOSGeometry*);

    static std::string apply(Operation operation, const std::string& a, const std::string& b) {
        Session geos;
        const auto left = geos.read(a);
        const auto right = geos.read(b);
        return geos.result(operation(geos.context, left.get(), right.get()));
    }

    // GEOS's reentrant C API: each call gets its own context, which also holds the last error message.
    struct Session {
        struct Destroy {
            GEOSContextHandle_t context;
            void operator()(GEOSGeometry* geometry) const { GEOSGeom_destroy_r(context, geometry); }
        };
        using Geometry = std::unique_ptr<GEOSGeometry, Destroy>;

        GEOSContextHandle_t context = GEOS_init_r();
        std::string error;

        Session() { GEOSContext_setErrorMessageHandler_r(context, remember, &error); }
        ~Session() { GEOS_finish_r(context); }
        Session(const Session&) = delete;
        Session& operator=(const Session&) = delete;

        Geometry own(GEOSGeometry* geometry) {
            if (!geometry) fail();
            return Geometry(geometry, Destroy{context});
        }

        Geometry read(const std::string& wkt) {
            GEOSWKTReader* reader = GEOSWKTReader_create_r(context);
            GEOSGeometry* geometry = GEOSWKTReader_read_r(context, reader, wkt.c_str());
            GEOSWKTReader_destroy_r(context, reader);
            return own(geometry);
        }

        std::string write(const GEOSGeometry* geometry) {
            GEOSWKTWriter* writer = GEOSWKTWriter_create_r(context);
            char* text = GEOSWKTWriter_write_r(context, writer, geometry);
            GEOSWKTWriter_destroy_r(context, writer);
            if (!text) fail();
            const std::string wkt = text;
            GEOSFree_r(context, text);
            return wkt;
        }

        // Takes ownership of a result and writes it normalised.
        std::string result(GEOSGeometry* geometry) {
            const Geometry owned = own(geometry);
            if (GEOSNormalize_r(context, owned.get()) != 0) fail();
            return write(owned.get());
        }

        [[noreturn]] void fail() const { throw std::runtime_error(error.empty() ? "GEOS operation failed" : error); }

        static void remember(const char* message, void* error) { *static_cast<std::string*>(error) = message; }
    };
};
```

Then call it from JavaScript:

```js
import { initNative, Overlay } from './native/overlay.h';

await initNative();
const parcel = 'POLYGON ((0 0, 10 0, 10 10, 0 10, 0 0))';
const floodZone = 'POLYGON ((5 5, 15 5, 15 15, 5 15, 5 5))';
const flooded = await Overlay.intersection(parcel, floodZone);
console.log(await Overlay.version()); // 3.15.0-CAPI-1.21.0
console.log(flooded, await Overlay.area(flooded)); // POLYGON ((5 5, 5 10, 10 10, 10 5, 5 5)) 25
console.log(await Overlay.area(await Overlay.unite(parcel, floodZone)), await Overlay.area(await Overlay.difference(parcel, floodZone))); // 175 75
```

- Shapes cross the binding as WKT strings, and results come back normalised, so the same shape always prints the same WKT.
- GEOS works in the plane: areas and distances are in the units of the coordinates. Project longitude and latitude before measuring them.
- Each call opens its own GEOS context with `GEOS_init_r`, which keeps the reentrant C API safe to call from several threads. When GEOS fails, the wrapper throws GEOS's message; for broken WKT, JavaScript catches an error reading `std::runtime_error: ParseException: Expected word but encountered end of stream`.

### More examples
Each one runs in your browser on [crossbind.dev/extensions/geos](https://crossbind.dev/extensions/geos/#examples), next to the code shown there:

- [Test points against a prepared polygon](https://crossbind.dev/extensions/geos/#02-zone): `GEOSPrepare_r` once, then `GEOSPreparedContainsXY_r` and `GEOSPreparedIntersectsXY_r` for each point, and `GEOSPreparedRelate_r` for the DE-9IM matrix.
- [Measure area, length and distance](https://crossbind.dev/extensions/geos/#03-measure): `GEOSArea_r`, `GEOSLength_r`, `GEOSDistance_r`, `GEOSNearestPoints_r` and `GEOSGetCentroid_r`.
- [Buffer points, lines and polygons](https://crossbind.dev/extensions/geos/#04-buffer): `GEOSBuffer_r`, `GEOSBufferWithStyle_r` with cap and join styles, and `GEOSOffsetCurve_r`.
- [Find why a polygon is invalid and repair it](https://crossbind.dev/extensions/geos/#05-validity): `GEOSisValidReason_r`, and `GEOSMakeValidWithParams_r` with both of its methods.

Setup for every platform: [crossbind.dev/extensions/geos](https://crossbind.dev/extensions/geos/#install). The same page has [a command-line program](https://crossbind.dev/extensions/geos/#wasi-program) built with `crossbind build -p wasi -e wasi`.

## What this build includes
- GEOS 3.15.0 (C API 1.21.0) as two static libraries: `libgeos_c`, the stable C API the examples use, and `libgeos`, the C++ library behind it.
- The C API the apps above run: overlays, prepared predicates and DE-9IM, buffers and offset curves, validity checks and both repair methods, coverage simplification and validation, Delaunay and Voronoi, hulls, and WKT and GeoJSON output.
- No data files: a GEOS module is its `.wasm` and loader alone. The one behind the examples and apps is about 1.6 MB of WebAssembly.
- GEOS's own `geosop` tool is not in the library packages; `@crossbind/extension-geos-standalone-wasi` ships it as a WASI command.

## Supported platforms
This is the main package; the binaries ship in one package per platform:

- **WebAssembly**, [`@crossbind/extension-geos-wasm`](https://www.npmjs.com/package/@crossbind/extension-geos-wasm): `wasm32`; single-threaded and multi-threaded.
- **Android**, [`@crossbind/extension-geos-android`](https://www.npmjs.com/package/@crossbind/extension-geos-android): `arm64-v8a` (64-bit ARM), `x86_64` (emulator).
- **iOS**, [`@crossbind/extension-geos-ios`](https://www.npmjs.com/package/@crossbind/extension-geos-ios): device (`arm64`), simulator (`arm64`).
- **macOS**, [`@crossbind/extension-geos-darwin`](https://www.npmjs.com/package/@crossbind/extension-geos-darwin): `arm64` (Apple silicon), `x64` (Intel); native Node.js addons.
- **Linux**, [`@crossbind/extension-geos-linux`](https://www.npmjs.com/package/@crossbind/extension-geos-linux): `x64`, `arm64`; glibc 2.28 or later, native Node.js addons.
- **Linux (musl)**, [`@crossbind/extension-geos-linuxmusl`](https://www.npmjs.com/package/@crossbind/extension-geos-linuxmusl): `x64`, `arm64`; musl 1.2.5 or later (Alpine 3.21 and later), native Node.js addons.
- **Windows**, [`@crossbind/extension-geos-win32`](https://www.npmjs.com/package/@crossbind/extension-geos-win32): `x64`, `arm64`; Windows 10 or later, native Node.js addons.
- **WASI library**, [`@crossbind/extension-geos-wasi`](https://www.npmjs.com/package/@crossbind/extension-geos-wasi): `wasm32-wasip3`; single-threaded.
- **WASI command**, [`@crossbind/extension-geos-standalone-wasi`](https://www.npmjs.com/package/@crossbind/extension-geos-standalone-wasi): the upstream `geosop` CLI as a `geosop-wasi` command (wasmtime 47+).
- **Node.js, ready-made**, [`@crossbind/extension-geos-standalone-napi`](https://www.npmjs.com/package/@crossbind/extension-geos-standalone-napi): prebuilt addons for macOS, Linux (glibc and musl) and Windows, `arm64` and `x64`: nothing to build.

## License
This project includes the precompiled GEOS library, which is distributed under the [GNU LGPL 2.1](https://github.com/libgeos/geos/blob/main/COPYING).

An app that ships GEOS conveys it, a web app included: carry GEOS's licence, which is this package's `LICENSE` file, and point to its source. The [LGPL playbook](https://github.com/crossbind/crossbind/blob/main/docs/playbooks/licensing-lgpl.md) covers the rest, such as keeping the WebAssembly a separate, replaceable file.

GEOS Homepage: [https://libgeos.org/](https://libgeos.org/)
