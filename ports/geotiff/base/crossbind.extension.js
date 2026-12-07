import cpp from '@crossbind/extension-cpp/crossbind.extension.js';

// @crossbind/port-geotiff: a library, its package for each platform linking what that package's package.json names.
export default function geotiff(options) {
    return {
        name: 'geotiff',
        contract: 11,
        root: import.meta.dirname,
        library: {
            platforms: {
                wasm: '@crossbind/port-geotiff-wasm',
                wasi: '@crossbind/port-geotiff-wasi',
                android: '@crossbind/port-geotiff-android',
                ios: '@crossbind/port-geotiff-ios',
                darwin: '@crossbind/port-geotiff-darwin',
                linux: '@crossbind/port-geotiff-linux',
                linuxmusl: '@crossbind/port-geotiff-linuxmusl',
                win32: '@crossbind/port-geotiff-win32',
            },
        },
        // Its public headers and what SWIG needs to read them, which cpp applies to its headers alone.
        extensions: () => [cpp({
            publicHeaders: ['geotiff.h', 'geotiffio.h', 'xtiffio.h', 'geo_normalize.h', 'geokeys.h', 'geovalues.h', 'geotiff_crossbind.h'],
            headerPrelude: { 'geo_keyp.h': ['geo_tiffp.h'], 'geonames.h': ['geokeys.h', 'geovalues.h'] },
            // Their key and code enums are filled from .inc files included inside the enum bodies.
            swigInlineIncludes: {
                'geokeys.h': ['geokeys.inc', 'geokeys_v1_1.inc'],
                'geovalues.h': [
                    'epsg_gcs.inc', 'epsg_datum.inc', 'epsg_units.inc', 'epsg_ellipse.inc', 'epsg_pm.inc', 'epsg_pcs.inc', 'epsg_proj.inc',
                    'geo_ctrans.inc', 'epsg_vertcs.inc',
                ],
            },
        })],
        ...(options === undefined ? {} : { options }),
    };
}
