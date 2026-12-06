// @crossbind/port-jpegturbo: a library, its package for each platform linking what that package's package.json names.
export default function jpegturbo(options) {
    return {
        name: 'jpegturbo',
        contract: 11,
        root: import.meta.dirname,
        library: {
            platforms: {
                wasm: '@crossbind/port-jpegturbo-wasm',
                wasi: '@crossbind/port-jpegturbo-wasi',
                android: '@crossbind/port-jpegturbo-android',
                ios: '@crossbind/port-jpegturbo-ios',
                darwin: '@crossbind/port-jpegturbo-darwin',
                linux: '@crossbind/port-jpegturbo-linux',
                linuxmusl: '@crossbind/port-jpegturbo-linuxmusl',
                win32: '@crossbind/port-jpegturbo-win32',
            },
        },
        ...(options === undefined ? {} : { options }),
    };
}
