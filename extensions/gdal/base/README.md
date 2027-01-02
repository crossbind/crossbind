# @crossbind/extension-gdal
**The GDAL geospatial library, prebuilt with crossbind for JavaScript, WebAssembly and React Native projects.**

<a href="https://www.npmjs.com/package/@crossbind/extension-gdal">
    <img alt="NPM version" src="https://img.shields.io/npm/v/@crossbind/extension-gdal/beta?style=for-the-badge" />
</a>
<a href="https://github.com/OSGeo/gdal">
    <img src="https://img.shields.io/badge/dynamic/json?url=https%3A%2F%2Fregistry.npmjs.org%2F%40crossbind%2Fport-gdal%2Fbeta&query=%24.nativeVersion&style=for-the-badge&label=GDAL" />
</a>
<a href="https://github.com/OSGeo/gdal/blob/master/LICENSE.TXT">
    <img alt="License" src="https://img.shields.io/badge/dynamic/json?url=https%3A%2F%2Fregistry.npmjs.org%2F%40crossbind%2Fport-gdal%2Fbeta&query=%24.license&style=for-the-badge&label=license" />
</a>

> Use it with **[crossbind](https://crossbind.dev)**, which lets JavaScript, TypeScript, Node.js and React Native code import C and C++ headers.

## See it run
Three apps on **[crossbind.dev/extensions/gdal](https://crossbind.dev/extensions/gdal/#apps)** run this package in your browser:

- **Vector converter.** Opens twenty vector formats, from zipped Shapefiles and GeoPackages to Esri File Geodatabases, and writes seventeen of them in another coordinate system, filtered by a SQL condition. The sample, a GeoPackage of eight cities, the lines between some of them and two regions, comes out of every writer with the layers, feature counts and extents the host's own ogr2ogr 3.13.0 writes; as a zipped File Geodatabase it is 28 files.
- **Terrain studio.** Hillshade, slope, aspect, roughness, TPI, contour lines and a viewshed on a generated 512 × 512 landscape of 30 m cells. It has 346 contour lines every 100 m, and from its centre, 10 m above the ground, 3,123 of its 262,144 cells are seen.
- **Pixels to polygons.** Paint on a grid and GDAL traces it. The sample grid, with specks under 5 pixels sieved out, becomes 3 polygons with 1 hole, of 1,500, 1,400 and 1,257 pixels, as the host's gdal_sieve.py and gdal_polygonize.py make them.

Their C++ wrappers are in [`landing/demos/lib-gdal`](https://github.com/crossbind/crossbind/tree/main/landing/demos/lib-gdal).

## Integration
`crossbind add` installs the library and the packages for the platforms listed in `crossbind.config.js`. Use `-p` to select platforms explicitly. This example adds the library to a browser project.

```sh
npx crossbind add @crossbind/extension-gdal@beta -p wasm
```

```diff
+import gdal from '@crossbind/extension-gdal';

export default {
+    extensions: [gdal()],
    output: 'browser',
    platforms: ['wasm'],
};
```

It brings cpp, `@crossbind/extension-cpp`, which its headers and the wrapper below need.

A Node.js addon (`crossbind build -p host -o node-addon`) links the desktop build of its platform instead: `@crossbind/extension-gdal-darwin`, `-linux`, `-linuxmusl` (Alpine and other musl systems) or `-win32`. `npx crossbind add @crossbind/extension-gdal@beta -p macos,linux,linuxmusl,windows` installs them.

## Usage
crossbind binds your C++ headers to JavaScript, so the usual pattern is a small wrapper around the library. This one converts GeoJSON text to other vector formats, reprojected, as the ogr2ogr tool does. Put it in your project's native folder (`src/native/` by default):

```cpp
// src/native/vector_converter.h
#pragma once

#include <cpl_error.h>
#include <cpl_string.h>
#include <cpl_vsi.h>
#include <gdal.h>
#include <gdal_utils.h>
#include <ogr_srs_api.h>
#include <ogrsf_frmts.h>

#include <cmath>
#include <stdexcept>
#include <string>

// Converts GeoJSON text to another vector format, reprojected, and reports what was written.
// It registers only the drivers it uses, so GDAL opens and writes these formats and no others.
class VectorConverter {
public:
    VectorConverter() {
        RegisterOGRGeoJSON();
        RegisterOGRGeoPackage();
        RegisterOGRFlatGeobuf();
        RegisterOGRShape();
    }

    std::string convert(const std::string& geojson, const std::string& format, const std::string& targetCrs,
                        const std::string& outputPath) {
        const char* input = "/vsimem/input.geojson";
        VSIFCloseL(VSIFileFromMemBuffer(input, reinterpret_cast<GByte*>(const_cast<char*>(geojson.data())), geojson.size(), FALSE));
        GDALDatasetH source = GDALOpenEx(input, GDAL_OF_VECTOR, nullptr, nullptr, nullptr);
        if (!source) fail(input);

        CPLStringList args;
        args.AddString("-f");
        args.AddString(format.c_str());
        args.AddString("-t_srs");
        args.AddString(targetCrs.c_str());
        GDALVectorTranslateOptions* options = GDALVectorTranslateOptionsNew(args.List(), nullptr);
        VSIUnlink(outputPath.c_str()); // replace the output of an earlier call
        GDALDatasetH written = GDALVectorTranslate(outputPath.c_str(), nullptr, 1, &source, options, nullptr);
        GDALVectorTranslateOptionsFree(options);
        GDALClose(source);
        if (!written) fail(input);

        OGRLayerH layer = GDALDatasetGetLayer(written, 0);
        OGREnvelope extent;
        OGR_L_GetExtent(layer, &extent, TRUE);
        OGRSpatialReferenceH crs = OGR_L_GetSpatialRef(layer);
        const char* authority = crs ? OSRGetAuthorityName(crs, nullptr) : nullptr;
        const char* code = crs ? OSRGetAuthorityCode(crs, nullptr) : nullptr;
        const std::string summary = format + ": " + std::to_string(OGR_L_GetFeatureCount(layer, TRUE)) + " features, " +
            (authority && code ? std::string(authority) + ":" + code : std::string("no CRS")) + ", extent " +
            std::to_string(std::llround(extent.MinX)) + " " + std::to_string(std::llround(extent.MinY)) + " " +
            std::to_string(std::llround(extent.MaxX)) + " " + std::to_string(std::llround(extent.MaxY));
        GDALClose(written);
        VSIUnlink(input);
        return summary;
    }

private:
    [[noreturn]] static void fail(const char* input) {
        const std::string reason = CPLGetLastErrorMsg();
        VSIUnlink(input);
        throw std::runtime_error(reason.empty() ? "GDAL could not convert the data" : reason);
    }
};
```

Then call it from JavaScript:

```js
import { initNative, VectorConverter } from './native/vector_converter.h';

await initNative();
const converter = await new VectorConverter();
const cities = JSON.stringify({
    type: 'FeatureCollection',
    features: [
        ['Istanbul', 28.9784, 41.0082],
        ['Ankara', 32.8597, 39.9334],
        ['Izmir', 27.1428, 38.4237],
    ].map(([name, lon, lat]) => ({ type: 'Feature', properties: { name }, geometry: { type: 'Point', coordinates: [lon, lat] } })),
});
console.log(await converter.convert(cities, 'GPKG', 'EPSG:3857', '/vsimem/cities.gpkg')); // GPKG: 3 features, EPSG:3857, extent 3021523 4639455 3657925 5013551
console.log(await converter.convert(cities, 'ESRI Shapefile', 'EPSG:32635', '/vsimem/cities.shp.zip')); // ESRI Shapefile: 3 features, EPSG:32635, extent 512465 4252837 1000822 4541552
```

- GDAL's C API takes paths, so text goes in through `/vsimem/`, GDAL's in-memory file system: `VSIFileFromMemBuffer` names the string's bytes as a file without copying them. To let a visitor download a result, write it under `/memfs/<general.name>/` instead and read it with `m.getFileBytes(path)`.
- Register the drivers you use, one by one, rather than calling `GDALAllRegister()`, so GDAL opens only the formats you expect. On WebAssembly that alone does not make the module smaller; see the sizes below.
- When GDAL fails, the wrapper throws GDAL's last error message; for an unknown format JavaScript catches an error reading ``std::runtime_error: Unable to find driver `NoSuchFormat'.``, and for an unknown code `std::runtime_error: Failed to process SRS definition: EPSG:999999`.

### More examples
Each one runs in your browser on [crossbind.dev/extensions/gdal](https://crossbind.dev/extensions/gdal/#examples), next to the code shown there:

- [Write a GeoTIFF and read its georeferencing back](https://crossbind.dev/extensions/gdal/#02-raster-info): `GDALCreate`, `GDALSetGeoTransform` and `OSRImportFromEPSG`, then `GDALOpenEx`, `GDALGetGeoTransform`, `GDALGetSpatialRef` and the `gdalinfo` report from `GDALInfo`.
- [Reproject a raster and write a Cloud-Optimized GeoTIFF](https://crossbind.dev/extensions/gdal/#03-cog): `GDALWarp` into a virtual raster, then `GDALTranslate` with `-of COG`.
- [Hillshade, slope and contour lines from an elevation model](https://crossbind.dev/extensions/gdal/#04-terrain): `GDALDEMProcessing` and `GDALContourGenerateEx`.
- [Read features and filter them by attribute and area](https://crossbind.dev/extensions/gdal/#05-features): `OGR_L_SetAttributeFilter`, `OGR_L_SetSpatialFilterRect` and `OGR_L_GetNextFeature` over a CSV opened with open options.

Setup for every platform: [crossbind.dev/extensions/gdal](https://crossbind.dev/extensions/gdal/#install). The same page has [a command-line program](https://crossbind.dev/extensions/gdal/#wasi-program) built with `crossbind build -p wasi -o wasi-cli`.

## What this build includes
- GDAL 3.13.4 as one static library, `libgdal`, with its dependencies from their own crossbind packages: PROJ 9.9.1, GEOS 3.15.1, SQLite 3.55.0, SpatiaLite 5.1.0, libtiff 4.7.2, libgeotiff 1.7.4, libjpeg-turbo 3.2.2, libwebp 1.6.0, zstd 1.6.0, LERC 4.3.1, zlib 1.4, Expat 2.11.0, libiconv 1.19.1, curl 8.24.0 and OpenSSL 4.1.1.
- 180 drivers: `GDALAllRegister()` registers 180, 127 of them for rasters and 62 for vectors (some do both), among them GTiff and COG, GPKG, OpenFileGDB, Shapefile, KML, PMTiles, MBTiles, Zarr and GRIB. There is no Arrow or Parquet (GeoParquet), JPEG 2000, netCDF, HDF4, HDF5 or LIBKML driver.
- Three of those can be added, and adding one [rebuilds GDAL in your project](https://crossbind.dev/guide/prebuilt-libraries/#rebuild):
  - `gdal({ features: ['parquet'] })` reads and writes Parquet and GeoParquet on every platform, with [`@crossbind/extension-arrow`](https://www.npmjs.com/package/@crossbind/extension-arrow), whose package for each platform your project installs, as `@crossbind/extension-arrow-wasm`. A folder of Parquet files does not open as one dataset. On WebAssembly it adds about 8.6 MB, 2.1 MB compressed.
  - `gdal({ features: ['hdf5'] })` reads HDF5 and reads and writes BAG on every platform, with [`@crossbind/extension-hdf5`](https://www.npmjs.com/package/@crossbind/extension-hdf5), whose package for each platform your project installs too, as `@crossbind/extension-hdf5-wasm`. Data compressed with SZIP cannot be read. On WebAssembly it adds about 3.5 MB, 1 MB compressed.
  - `gdal({ features: ['jpeg2000'] })` takes OpenJPEG from ConanCenter. WASI does not have it, because Conan does not build for it.
- GDAL's data files (about 2.9 MB) and PROJ's, with `proj.db` (about 10.7 MB). A browser build preloads both as one `<name>-….browser.data.txt` of about 13.5 MB next to its `.wasm`, however few drivers it registers; a WASI build copies them to `dist/data`.
- Size on WebAssembly: registering drivers one by one is not enough on its own, because `GDALDataset::ExecuteSQL` reaches `GDALAllRegister` through the SQLite dialect and links every driver. The module behind the apps above registers 5 raster and 20 vector drivers, redirects that call with the linker's `--wrap` and leaves curl, OpenSSL, SpatiaLite, WebP, LERC and JPEG out with `crossbind.overrides.js` ([its config](https://github.com/crossbind/crossbind/tree/main/landing/demos/lib-gdal)). It is about 16.5 MB of WebAssembly; the same headers without those steps link to about 38.7 MB.

  | Step, applied to the full link | WebAssembly |
  |---|---:|
  | Every driver, as linked by `GDALAllRegister` | 38,702,527 B |
  | `--wrap=GDALAllRegister`: only the drivers registered | 30,118,507 B |
  | also without the `gdal` command-line framework, which GPKG, OpenFileGDB and COG declare | 27,786,568 B |
  | also without curl and OpenSSL, which the apps do not use | 23,565,075 B |
  | also without SpatiaLite, with `SPATIALITE_LOAD=FALSE` | 17,296,769 B |
  | also without WebP, LERC and JPEG | 16,451,235 B |

- Remote files on WebAssembly: `/vsicurl/` reads through fetch, as [`@crossbind/extension-curl`](https://www.npmjs.com/package/@crossbind/extension-curl) sends every transfer there, so the parallel range requests of one call run one after another. In a build linked with `-sJSPI`, several calls read at once, each with a dataset of its own. `/vsis3/` and the WMS driver's tile requests go the same way. All three are checked in a Web Worker, where crossbind's browser runtime runs by default. The server has to allow the page's origin (CORS), and Safari asks it with a preflight request first. A server that ignores `Range` or refuses `HEAD` still works: GDAL then reads the whole file. `/vsis3/` asks more of a bucket's CORS rules: GDAL reads an object's size from `Content-Range`, which a page sees only when the rules expose that header, and signed requests need `authorization`, `x-amz-content-sha256` and `x-amz-date` among the allowed headers.
- Single-threaded WebAssembly and WASI have no threads. What GDAL hands to a thread elsewhere, the calling one does there, so asking for several, as `-multi`, `NUM_THREADS` and `GDAL_NUM_THREADS` do, gives the same result and no speed. Single-threaded WebAssembly holds a file read through `/vsicurl_streaming/` in memory whole. In Node.js with `threading: 'mt'` that prefix does not work: GDAL reads it on a thread of its own, where curl cannot transfer.
- The GDAL command-line tools are not in the library packages; `@crossbind/extension-gdal-standalone-wasi` ships the `gdal` program with the classic tools, `gdalinfo` and `ogr2ogr` among them, as WASI commands.

## Supported platforms
This is the main package; the binaries ship in one package per platform:

- **WebAssembly**, [`@crossbind/extension-gdal-wasm`](https://www.npmjs.com/package/@crossbind/extension-gdal-wasm): `wasm32`; single-threaded and multi-threaded.
- **Android**, [`@crossbind/extension-gdal-android`](https://www.npmjs.com/package/@crossbind/extension-gdal-android): `arm64-v8a` (64-bit ARM), `x86_64` (emulator).
- **iOS**, [`@crossbind/extension-gdal-ios`](https://www.npmjs.com/package/@crossbind/extension-gdal-ios): device (`arm64`), simulator (`arm64`).
- **macOS**, [`@crossbind/extension-gdal-darwin`](https://www.npmjs.com/package/@crossbind/extension-gdal-darwin): `arm64` (Apple silicon), `x64` (Intel); native Node.js addons.
- **Linux**, [`@crossbind/extension-gdal-linux`](https://www.npmjs.com/package/@crossbind/extension-gdal-linux): `x64`, `arm64`; glibc 2.28 or later, native Node.js addons.
- **Linux (musl)**, [`@crossbind/extension-gdal-linuxmusl`](https://www.npmjs.com/package/@crossbind/extension-gdal-linuxmusl): `x64`, `arm64`; musl 1.2.5 or later (Alpine 3.21 and later), native Node.js addons.
- **Windows**, [`@crossbind/extension-gdal-win32`](https://www.npmjs.com/package/@crossbind/extension-gdal-win32): `x64`, `arm64`; Windows 10 or later, native Node.js addons.
- **WASI library**, [`@crossbind/extension-gdal-wasi`](https://www.npmjs.com/package/@crossbind/extension-gdal-wasi): `wasm32-wasip3`; single-threaded.
- **WASI command**, [`@crossbind/extension-gdal-standalone-wasi`](https://www.npmjs.com/package/@crossbind/extension-gdal-standalone-wasi): the upstream `gdal` CLI and its classic tools as `<tool>-wasi` commands (wasmtime 47+).
- **Node.js, ready-made**, [`@crossbind/extension-gdal-standalone-napi`](https://www.npmjs.com/package/@crossbind/extension-gdal-standalone-napi): prebuilt addons for macOS, Linux (glibc and musl) and Windows, `arm64` and `x64`: nothing to build.

## License
This project includes the precompiled GDAL library, which is distributed under the [MIT License](https://github.com/OSGeo/gdal/blob/master/LICENSE.TXT).

The platform packages link GDAL's dependencies statically, and some have other licences: GEOS and libiconv are LGPL-2.1-or-later, and SpatiaLite is MPL-1.1, GPL-2.0-or-later or LGPL-2.1-or-later. An app that ships them conveys them, a web app included: carry their licences and point to their sources. The [guide](https://crossbind.dev/guide/licenses/#lgpl) covers the rest, such as keeping the WebAssembly a separate, replaceable file.

GDAL Homepage: [https://gdal.org/](https://gdal.org/)
