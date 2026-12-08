import cpp from '@crossbind/extension-cpp/crossbind.extension.js';

// @crossbind/extension-sqlite3: a library, its package for each platform linking what that package's package.json names.
export default function sqlite3(options) {
    return {
        name: 'sqlite3',
        contract: 11,
        root: import.meta.dirname,
        library: {
            platforms: {
                wasm: '@crossbind/extension-sqlite3-wasm',
                wasi: '@crossbind/extension-sqlite3-wasi',
                android: '@crossbind/extension-sqlite3-android',
                ios: '@crossbind/extension-sqlite3-ios',
                darwin: '@crossbind/extension-sqlite3-darwin',
                linux: '@crossbind/extension-sqlite3-linux',
                linuxmusl: '@crossbind/extension-sqlite3-linuxmusl',
                win32: '@crossbind/extension-sqlite3-win32',
            },
        },
        // Its public headers and what SWIG needs to read them, which cpp applies to its headers alone.
        extensions: () => [cpp({
            publicHeaders: ['sqlite3.h'],
            // Declared in sqlite3.h but not in this build of the library, so bindings of the header
            // would not link: debug-only mutex checks, Windows-only calls, and features behind
            // SQLITE_ENABLE_* options the port leaves off.
            ignoredDeclarations: [
                'sqlite3_mutex_held',
                'sqlite3_mutex_notheld',
                'sqlite3_win32_set_directory',
                'sqlite3_win32_set_directory8',
                'sqlite3_win32_set_directory16',
                'sqlite3_unlock_notify',
                'sqlite3_stmt_scanstatus',
                'sqlite3_stmt_scanstatus_v2',
                'sqlite3_stmt_scanstatus_reset',
                'sqlite3_snapshot_get',
                'sqlite3_snapshot_open',
                'sqlite3_snapshot_free',
                'sqlite3_snapshot_cmp',
                'sqlite3_snapshot_recover',
                'sqlite3_carray_bind',
                'sqlite3_carray_bind_v2',
            ],
        })],
        ...(options === undefined ? {} : { options }),
    };
}
