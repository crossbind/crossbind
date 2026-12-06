// @crossbind/port-geos: a library, its package for each platform linking what that package's package.json names.
export default function geos(options) {
    return {
        name: 'geos',
        contract: 10,
        root: import.meta.dirname,
        library: {
            platforms: {
                wasm: '@crossbind/port-geos-wasm',
                wasi: '@crossbind/port-geos-wasi',
                android: '@crossbind/port-geos-android',
                ios: '@crossbind/port-geos-ios',
                darwin: '@crossbind/port-geos-darwin',
                linux: '@crossbind/port-geos-linux',
                linuxmusl: '@crossbind/port-geos-linuxmusl',
                win32: '@crossbind/port-geos-win32',
            },
        },
        ...(options === undefined ? {} : { options }),
    };
}
