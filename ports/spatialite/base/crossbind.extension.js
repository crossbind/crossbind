// @crossbind/port-spatialite: a library, its package for each platform linking what that package's package.json names.
export default function spatialite(options) {
    return {
        name: 'spatialite',
        contract: 10,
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
        ...(options === undefined ? {} : { options }),
    };
}
