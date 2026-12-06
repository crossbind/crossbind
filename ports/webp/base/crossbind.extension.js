// @crossbind/port-webp: a library, its package for each platform linking what that package's package.json names.
export default function webp(options) {
    return {
        name: 'webp',
        contract: 11,
        root: import.meta.dirname,
        library: {
            platforms: {
                wasm: '@crossbind/port-webp-wasm',
                wasi: '@crossbind/port-webp-wasi',
                android: '@crossbind/port-webp-android',
                ios: '@crossbind/port-webp-ios',
                darwin: '@crossbind/port-webp-darwin',
                linux: '@crossbind/port-webp-linux',
                linuxmusl: '@crossbind/port-webp-linuxmusl',
                win32: '@crossbind/port-webp-win32',
            },
        },
        ...(options === undefined ? {} : { options }),
    };
}
