// @crossbind/port-geotiff: a library, its package for each platform linking what that package's package.json names.
export default function geotiff(options) {
    return {
        name: 'geotiff',
        contract: 10,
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
        ...(options === undefined ? {} : { options }),
    };
}
