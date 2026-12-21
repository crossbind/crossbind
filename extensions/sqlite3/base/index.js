import cpp from '@crossbind/extension-cpp';
import { configure } from 'crossbind/kit';

const DEFINES = '-DSQLITE_NOHAVE_SYSTEM -DSQLITE_DISABLE_LFS -DSQLITE_ENABLE_FTS3 -DSQLITE_ENABLE_FTS3_PARENTHESIS -DSQLITE_ENABLE_JSON1 -DSQLITE_ENABLE_NORMALIZE -DSQLITE_ENABLE_COLUMN_METADATA -DHAVE_GETHOSTUUID=0 -DSQLITE_ENABLE_RTREE=1';
// The shell's link on wasi takes LDFLAGS and not the LIBS, and .load needs wasi-libc's libdl.
const SHELL_LIBS = '-lwasi-emulated-signal -lwasi-emulated-getpid -lwasi-emulated-process-clocks -ldl';
// SQLite hosts each release under its year, which its version does not say: bump both together.
const RELEASE_YEAR = 2026;
const archiveOf = (version) => {
    const [major, minor, patch] = version.split('.').map(Number);
    return major * 1000000 + minor * 10000 + patch * 100;
};

export default (options) => ({
    name: 'sqlite3',
    contract: 13,
    root: import.meta.dirname,
    ...(options === undefined ? {} : { options }),
    features: { tools: false },
    extensions: [cpp({
        publicHeaders: ['sqlite3.h'],
        // Declared but not in this build: debug-only mutex checks, Windows-only calls, and features behind options left off.
        ignoredDeclarations: [
            'sqlite3_mutex_held', 'sqlite3_mutex_notheld', 'sqlite3_win32_set_directory', 'sqlite3_win32_set_directory8',
            'sqlite3_win32_set_directory16', 'sqlite3_unlock_notify', 'sqlite3_stmt_scanstatus', 'sqlite3_stmt_scanstatus_v2',
            'sqlite3_stmt_scanstatus_reset', 'sqlite3_snapshot_get', 'sqlite3_snapshot_open', 'sqlite3_snapshot_free',
            'sqlite3_snapshot_cmp', 'sqlite3_snapshot_recover', 'sqlite3_carray_bind', 'sqlite3_carray_bind_v2',
        ],
    })],
    library: {
        passEnv: ['SQLITE_*'],
        packages: {
            wasm: '@crossbind/extension-sqlite3-wasm',
            wasi: '@crossbind/extension-sqlite3-wasi',
            android: '@crossbind/extension-sqlite3-android',
            ios: '@crossbind/extension-sqlite3-ios',
            macos: '@crossbind/extension-sqlite3-darwin',
            linux: '@crossbind/extension-sqlite3-linux',
            linuxmusl: '@crossbind/extension-sqlite3-linuxmusl',
            windows: '@crossbind/extension-sqlite3-win32',
        },
        programs: ({ features }) => (features.tools ? ['sqlite3'] : []),
        recipe: {
            source: ({ version }) => `https://www.sqlite.org/${RELEASE_YEAR}/sqlite-autoconf-${archiveOf(version)}.tar.gz`,
            sha256: '1d9c4569215c99f8e8e1c4a8aa405a89105de45bb1ce010a6bfba9dfa74049e8',
            edits: ({ platform, libType, features }) => [
                // Its Makefile leaves the shell out on this one condition alone.
                ...(features.tools ? [] : [
                    { files: ['Makefile.in'], find: 'all: sqlite3$(T.exe)-$(HAVE_WASI_SDK)', replace: 'all: sqlite3$(T.exe)-1' },
                    { files: ['Makefile.in'], find: 'install: install-shell-$(HAVE_WASI_SDK)', replace: 'install: install-shell-1' },
                ]),
                // sqlite3.h leaves extension loading out of every __wasi__ build, and a linked extension then never gets its API.
                ...(platform === 'wasi' ? [{ files: ['sqlite3.h', 'sqlite3.c'], find: '#  define SQLITE_OMIT_LOAD_EXTENSION\n', replace: '' }] : []),
                // SQLite 3.55's -runtests calls popen and pclose even with SQLITE_OMIT_POPEN. WASI cannot start child processes.
                ...(platform === 'wasi' && features.tools ? [
                    { files: ['shell.c'], find: /^ +" +-runtests SCRIPT\.\.\..*\n/gm, replace: '' },
                    { files: ['shell.c'], find: /^static void runShellSubprocess\([\s\S]*?^\}\n/gm, replace: '' },
                    {
                        files: ['shell.c'],
                        find: /^ {2}if\( bTestMode \)\{[\s\S]*?^ {2}\}$/gm,
                        replace: '  if( bTestMode ){\n    eputz("-runtests is unavailable on WASI\\n");\n    rc = 1;\n    goto shell_main_exit;\n  }',
                    },
                ] : []),
                ...(libType === 'shared' ? [{
                    files: ['Makefile.in'],
                    find: 'install-dll-unix-generic: install-dll-out-implib',
                    replace: 'install-dll-unix-generic: install-dll-out-implib\n\t$(INSTALL) $(libsqlite3.DLL) "$(install-dir.lib)"\ninstall-dll-unix-generic2:',
                }] : []),
            ],
            args: ({ libType, threading }) => [...(libType === 'shared' ? ['--disable-rpath'] : []), ...(threading === 'mt' ? ['--enable-threadsafe'] : [])],
            buildEnv: ({ platform, libType, buildType, features }) => ({
                // configure adds no -O of its own: -O2 is SQLite's default, and -O3 was no faster.
                CFLAGS: [...(libType === 'shared' ? ['-fPIE -fPIC'] : []), ...(buildType === 'release' ? ['-O2'] : []), DEFINES].join(' '),
                ...(libType === 'shared' ? { LDFLAGS: '-pie -Wl,-soname,libsqlite3.so' } : {}),
                ...(platform === 'wasi' && features.tools ? { LDFLAGS: SHELL_LIBS, LIBS: SHELL_LIBS } : {}),
            }),
            build: configure,
        },
    },
});
