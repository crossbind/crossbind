import cpp from '@crossbind/extension-cpp';
import geos from '@crossbind/extension-geos';
import iconv from '@crossbind/extension-iconv';
import proj from '@crossbind/extension-proj';
import sqlite3 from '@crossbind/extension-sqlite3';
import zlib from '@crossbind/extension-zlib';
import { configure } from 'crossbind/kit';

// Its probes link C++ archives (geos) with the C compiler, so each platform's C++ runtime is spelled out.
const APPLE_AND_ANDROID = '-lstdc++ -lsqlite3 -lm -ltiff -lgeos';
const PROBE_LIBS = {
    wasm: '-lsqlite3',
    wasi: '-fwasm-exceptions -lc++ -lc++abi -lunwind -lsqlite3',
    android: `${APPLE_AND_ANDROID} -llog`,
    ios: APPLE_AND_ANDROID,
    macos: APPLE_AND_ANDROID,
    linux: '-lc++ -lpthread -ldl -lsqlite3 -lm -ltiff -lgeos',
    linuxmusl: '-lc++ -lsqlite3 -lm -ltiff -lgeos',
    windows: '-lc++ -lsqlite3 -ltiff -lgeos',
};

export default (options) => ({
    name: 'spatialite',
    contract: 13,
    root: import.meta.dirname,
    ...(options === undefined ? {} : { options }),
    extensions: [
        cpp({
            publicHeaders: ['spatialite.h'],
            // Its public headers use sqlite3 and gaia types without including their headers.
            headerPrelude: ['sqlite3.h', 'spatialite/gaiageo.h', 'spatialite.h'],
            // Declared but not in this build: a misspelling it never defines, and loaders that need minizip or FreeXL.
            ignoredDeclarations: ['spatialite_set_verbode_mode', 'load_zip_shapefile', 'load_zip_dbf', 'load_XL'],
        }),
        geos(), proj(), sqlite3(), zlib(), iconv(),
    ],
    library: {
        packages: {
            wasm: '@crossbind/extension-spatialite-wasm',
            wasi: '@crossbind/extension-spatialite-wasi',
            android: '@crossbind/extension-spatialite-android',
            ios: '@crossbind/extension-spatialite-ios',
            macos: '@crossbind/extension-spatialite-darwin',
            linux: '@crossbind/extension-spatialite-linux',
            linuxmusl: '@crossbind/extension-spatialite-linuxmusl',
            windows: '@crossbind/extension-spatialite-win32',
        },
        recipe: {
            source: ({ version }) => `https://www.gaia-gis.it/gaia-sins/libspatialite-sources/libspatialite-${version}.tar.gz`,
            sha256: '43be2dd349daffe016dd1400c5d11285828c22fea35ca5109f21f3ed50605080',
            // Its autotools helpers are from 2009 and cannot name an arm64 build host. Both come from current GNU.
            copyToSource: { 'config.sub': 'config.sub', 'config.guess': 'config.guess' },
            // Android keeps its threads in libc.
            edits: ({ platform }) => (platform === 'android' ? [{ files: ['configure', 'configure.ac', 'src/Makefile.in', 'src/Makefile.am'], find: ' -lpthread', replace: '' }] : []),
            args: ({ platform, deps }) => [
                ...(platform === 'wasm' ? ['--host=x86_64-pc-linux-gnu'] : []),
                '--enable-geosadvanced=yes', '--enable-geopackage=yes', '--enable-examples=no', '--enable-minizip=no',
                '--enable-libxml2=no', '--enable-freexl=no', '--disable-rttopo', '--disable-gcp',
                ...(deps.geos ? [`--with-geosconfig=${deps.geos.dir}/bin/geos-config`] : []),
                ...(deps.sqlite3 ? [`SQLITE3_CFLAGS=-I${deps.sqlite3.dir}/include`, `SQLITE3_LIBS=-L${deps.sqlite3.dir}/lib`] : []),
            ],
            buildEnv: ({ platform }) => ({ LDFLAGS: PROBE_LIBS[platform], LIBS: PROBE_LIBS[platform] }),
            build: configure,
        },
    },
});
