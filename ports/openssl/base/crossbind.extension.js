// @crossbind/port-openssl: a library, its package for each platform linking what that package's package.json names.
export default function openssl(options) {
    return {
        name: 'openssl',
        contract: 10,
        root: import.meta.dirname,
        library: {
            platforms: {
                wasm: '@crossbind/port-openssl-wasm',
                wasi: '@crossbind/port-openssl-wasi',
                android: '@crossbind/port-openssl-android',
                ios: '@crossbind/port-openssl-ios',
                darwin: '@crossbind/port-openssl-darwin',
                linux: '@crossbind/port-openssl-linux',
                linuxmusl: '@crossbind/port-openssl-linuxmusl',
                win32: '@crossbind/port-openssl-win32',
            },
        },
        ...(options === undefined ? {} : { options }),
    };
}
