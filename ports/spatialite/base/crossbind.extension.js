import cpp from '@crossbind/extension-cpp/crossbind.extension.js';

// @crossbind/extension-spatialite: a library, its package for each platform linking what that package's package.json names.
export default function spatialite(options) {
    return {
        name: 'spatialite',
        contract: 11,
        root: import.meta.dirname,
        library: {
            platforms: {
                wasm: '@crossbind/extension-spatialite-wasm',
                wasi: '@crossbind/extension-spatialite-wasi',
                android: '@crossbind/extension-spatialite-android',
                ios: '@crossbind/extension-spatialite-ios',
                darwin: '@crossbind/extension-spatialite-darwin',
                linux: '@crossbind/extension-spatialite-linux',
                linuxmusl: '@crossbind/extension-spatialite-linuxmusl',
                win32: '@crossbind/extension-spatialite-win32',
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
