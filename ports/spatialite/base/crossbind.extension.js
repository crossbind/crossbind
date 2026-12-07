import cpp from '@crossbind/extension-cpp/crossbind.extension.js';

// @crossbind/port-spatialite: a library, its package for each platform linking what that package's package.json names.
export default function spatialite(options) {
    return {
        name: 'spatialite',
        contract: 11,
        root: import.meta.dirname,
        library: {
            platforms: {
                wasm: '@crossbind/port-spatialite-wasm',
                wasi: '@crossbind/port-spatialite-wasi',
                android: '@crossbind/port-spatialite-android',
                ios: '@crossbind/port-spatialite-ios',
                darwin: '@crossbind/port-spatialite-darwin',
                linux: '@crossbind/port-spatialite-linux',
                linuxmusl: '@crossbind/port-spatialite-linuxmusl',
                win32: '@crossbind/port-spatialite-win32',
            },
        },
        // Its public headers and what SWIG needs to read them, which cpp applies to its headers alone.
        extensions: () => [cpp({
            publicHeaders: ['spatialite.h'],
            // Spatialite's public headers use sqlite3 and gaia types without including their headers.
            headerPrelude: ['sqlite3.h', 'spatialite/gaiageo.h', 'spatialite.h'],
            // Declared but not in this build of the library, so bindings of the headers would not
            // link: a misspelling the library never defines (it has spatialite_set_verbose_mode),
            // and loaders that need minizip or FreeXL, which the port leaves out.
            ignoredDeclarations: ['spatialite_set_verbode_mode', 'load_zip_shapefile', 'load_zip_dbf', 'load_XL'],
        })],
        ...(options === undefined ? {} : { options }),
    };
}
