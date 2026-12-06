// @crossbind/port-expat: a library, its package for each platform linking what that package's package.json names.
export default function expat(options) {
    return {
        name: 'expat',
        contract: 11,
        root: import.meta.dirname,
        library: {
            platforms: {
                wasm: '@crossbind/port-expat-wasm',
                wasi: '@crossbind/port-expat-wasi',
                android: '@crossbind/port-expat-android',
                ios: '@crossbind/port-expat-ios',
                darwin: '@crossbind/port-expat-darwin',
                linux: '@crossbind/port-expat-linux',
                linuxmusl: '@crossbind/port-expat-linuxmusl',
                win32: '@crossbind/port-expat-win32',
            },
        },
        ...(options === undefined ? {} : { options }),
    };
}
