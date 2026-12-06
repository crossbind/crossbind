// @crossbind/port-curl: a library, its package for each platform linking what that package's package.json names.
export default function curl(options) {
    return {
        name: 'curl',
        contract: 11,
        root: import.meta.dirname,
        library: {
            platforms: {
                wasm: '@crossbind/port-curl-wasm',
                wasi: '@crossbind/port-curl-wasi',
                android: '@crossbind/port-curl-android',
                ios: '@crossbind/port-curl-ios',
                darwin: '@crossbind/port-curl-darwin',
                linux: '@crossbind/port-curl-linux',
                linuxmusl: '@crossbind/port-curl-linuxmusl',
                win32: '@crossbind/port-curl-win32',
            },
        },
        ...(options === undefined ? {} : { options }),
    };
}
