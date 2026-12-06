// @crossbind/port-sqlite3: a library, its package for each platform linking what that package's package.json names.
export default function sqlite3(options) {
    return {
        name: 'sqlite3',
        contract: 10,
        root: import.meta.dirname,
        library: {
            platforms: {
                wasm: '@crossbind/port-sqlite3-wasm',
                wasi: '@crossbind/port-sqlite3-wasi',
                android: '@crossbind/port-sqlite3-android',
                ios: '@crossbind/port-sqlite3-ios',
                darwin: '@crossbind/port-sqlite3-darwin',
                linux: '@crossbind/port-sqlite3-linux',
                linuxmusl: '@crossbind/port-sqlite3-linuxmusl',
                win32: '@crossbind/port-sqlite3-win32',
            },
        },
        ...(options === undefined ? {} : { options }),
    };
}
