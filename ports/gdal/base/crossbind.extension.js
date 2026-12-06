import conan from '@crossbind/extension-conan/crossbind.extension.js';

const OPENJPEG = '2.5.3';

// @crossbind/port-gdal: a library, its package for each platform linking what that package's package.json names.
export default function gdal(options) {
    return {
        name: 'gdal',
        contract: 11,
        root: import.meta.dirname,
        library: {
            platforms: {
                wasm: '@crossbind/port-gdal-wasm',
                wasi: '@crossbind/port-gdal-wasi',
                android: '@crossbind/port-gdal-android',
                ios: '@crossbind/port-gdal-ios',
                darwin: '@crossbind/port-gdal-darwin',
                linux: '@crossbind/port-gdal-linux',
                linuxmusl: '@crossbind/port-gdal-linuxmusl',
                win32: '@crossbind/port-gdal-win32',
            },
        },
        // What its prebuilt is built without, and with: one asked otherwise builds gdal from source in the project.
        features: {
            default: ['curl'],
            jpeg2000: {
                extensions: () => [conan({ openjpeg: OPENJPEG })],
                getBuildParams: (target, depPaths) => (depPaths.openjp2
                    ? ['-DGDAL_USE_OPENJPEG=ON', `-DOPENJPEG_INCLUDE_DIR=${depPaths.openjp2.header}/openjpeg-2.5`, `-DOPENJPEG_LIBRARY=${depPaths.openjp2.lib}`]
                    : []),
            },
            curl: { getOffBuildParams: () => ['-DGDAL_USE_CURL=OFF'] },
        },
        ...(options === undefined ? {} : { options }),
    };
}
