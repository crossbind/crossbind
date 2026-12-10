const platformBuild = {
    'wasm': ['--disable-shared', '--host=wasm32-unknown-emscripten'],
    // Fake a known host to force cross mode; the wasi CC decides the real target.
    'wasi': ['--disable-shared', '--host=x86_64-pc-linux-gnu'],

    'android-arm64-v8a': ['--disable-static', '--host=aarch64-linux-android', '--disable-rpath'],
    'android-x86_64': ['--disable-static', '--host=x86_64-linux-android', '--disable-rpath'],
    'ios-iphoneos': ['--disable-shared', '--host=arm-apple-darwin'],
    'ios-iphonesimulator': ['--disable-shared', '--host=x86_64-apple-darwin'],
    'darwin-arm64': ['--disable-shared', '--host=aarch64-apple-darwin'],
    'darwin-x64': ['--disable-shared', '--host=x86_64-apple-darwin'],
    'linux-arm64': ['--disable-shared', '--host=aarch64-linux-gnu'],
    'linux-x64': ['--disable-shared', '--host=x86_64-linux-gnu'],
    'linuxmusl-arm64': ['--disable-shared', '--host=aarch64-linux-musl'],
    'linuxmusl-x64': ['--disable-shared', '--host=x86_64-linux-musl'],
    'win32-arm64': ['--disable-shared', '--host=aarch64-w64-mingw32'],
    'win32-x64': ['--disable-shared', '--host=x86_64-w64-mingw32'],
};

const SQLITE_DEFINES = '-DSQLITE_NOHAVE_SYSTEM -DSQLITE_DISABLE_LFS -DSQLITE_ENABLE_FTS3 -DSQLITE_ENABLE_FTS3_PARENTHESIS -DSQLITE_ENABLE_JSON1 -DSQLITE_ENABLE_NORMALIZE -DSQLITE_ENABLE_COLUMN_METADATA -DHAVE_GETHOSTUUID=0 -DSQLITE_ENABLE_RTREE=1';

// Library packages ship archives only: the Makefile gates the CLI shell on HAVE_WASI_SDK, pin that gate shut on every platform.
const noShellReplaceList = [
    {
        regex: 'all: sqlite3\\$\\(T\\.exe\\)-\\$\\(HAVE_WASI_SDK\\)',
        replacement: 'all: sqlite3$(T.exe)-1',
        paths: ['Makefile.in'],
    },
    {
        regex: 'install: install-shell-\\$\\(HAVE_WASI_SDK\\)',
        replacement: 'install: install-shell-1',
        paths: ['Makefile.in'],
    },
];

// sqlite3.h leaves extension loading out of every __wasi__ build, and sqlite3ext.h's SQLITE_EXTENSION_INIT2 is
// then a no-op, so a statically linked extension (GDAL's SQLite dialect) never gets its API. Keep it, as on wasm.
export const wasiLoadExtensionReplaceList = [
    {
        regex: '#  define SQLITE_OMIT_LOAD_EXTENSION\\n',
        replacement: '',
        paths: ['sqlite3.h', 'sqlite3.c'],
    },
];

export default {
    sha256: '926ef8d3eab93fbf6e06011901273eec076b25594a4e1cdadd50c987f4f6d64e', // sqlite-autoconf-3540100.tar.gz
    // SQLite hosts each release under its release-year directory; bump RELEASE_YEAR together with
    // nativeVersion (the year cannot be derived from the version number).
    getURL: (version) => {
        const RELEASE_YEAR = 2026;
        const versionArray = version.split('.');
        const VERSION = (versionArray[0] * 1000000 + versionArray[1] * 10000 + versionArray[2] * 100).toString();
        return `https://www.sqlite.org/${RELEASE_YEAR}/sqlite-autoconf-${VERSION}.tar.gz`;
    },
    buildType: 'configure',
    sourceReplaceList: (target) => [
        ...noShellReplaceList,
        ...(target.platform === 'wasi' ? wasiLoadExtensionReplaceList : []),
    ],
    getBuildParams: (target) => [
        ...(platformBuild[target.platform] || platformBuild[`${target.platform}-${target.arch}`] || []),
        ...(target.runtime === 'mt' ? ['--enable-threadsafe'] : []),
    ],
    // configure takes CFLAGS as given and adds no -O of its own: a release archive built without one ran
    // speedtest1 half as fast. -O2 is SQLite's own default; -O3 was no faster and grew the wasm by 8%.
    env: (target) => {
        const cflags = `${target.buildType === 'release' ? '-O2 ' : ''}${SQLITE_DEFINES}`;
        return target.platform === 'android'
            ? [
                `CFLAGS="-fPIE -fPIC ${cflags}"`,
                'LDFLAGS="-pie -Wl,-soname,libsqlite3.so"',
            ]
            : [
                `CFLAGS="${cflags}"`,
            ];
    },
};
