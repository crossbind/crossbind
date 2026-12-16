import reactNative from '@crossbind/extension-react-native';
import matrix from '@crossbind/example-lib-prebuilt-matrix';
import embindRustDemo from '@crossbind/embind-rust-demo';
import conformanceRust from '@crossbind/conformance-rust';
import curl from '@crossbind/extension-curl';
import expat from '@crossbind/extension-expat';
import gdal from '@crossbind/extension-gdal';
import geos from '@crossbind/extension-geos';
import geotiff from '@crossbind/extension-geotiff';
import iconv from '@crossbind/extension-iconv';
import openssl from '@crossbind/extension-openssl';
import proj from '@crossbind/extension-proj';
import spatialite from '@crossbind/extension-spatialite';
import sqlite3 from '@crossbind/extension-sqlite3';
import tiff from '@crossbind/extension-tiff';
import webp from '@crossbind/extension-webp';
import zlib from '@crossbind/extension-zlib';
// embind-rust demo: a Rust package rust({ crate: '.' }) builds, consumed as a prebuilt dep.
import { conformanceCpp } from '@crossbind/conformance/config.mjs';
import cargo from '@crossbind/extension-cargo';
import cpp from '@crossbind/extension-cpp';

export default {
    output: 'react-native',
    platforms: ['ios', 'android'],
    extensions: [
        reactNative(),
        // The conformance kit's headers need a prelude and an ignored declaration on every leg.
        // The conformance kit's header lives in its own workspace package; listing its dir
        // here feeds swig and the native bridge compile include path.
        cpp({ ...conformanceCpp, headerDir: ['src/native', '../conformance/native'] }),
        matrix(),
        embindRustDemo(),
        conformanceRust(),
        curl(),
        expat(),
        gdal(),
        geos(),
        geotiff(),
        iconv(),
        openssl(),
        proj(),
        spatialite(),
        sqlite3(),
        tiff(),
        webp(),
        zlib(),
        // Upstream crates available to app-local .rs surfaces (src/native/*.rs) - the Rust
        // analog of linking a C library and using it from your own native.h classes.
        cargo({
            geo: '0.29',
            wkt: '0.11',
            // Direct crate imports (`import { Uuid } from 'cargo:uuid'`): bridged from crate sources.
            uuid: { version: '1', features: ['v4'] },
            semver: '1',
            regex: '1',
            'xxhash-rust': { version: '0.8', features: ['xxh3', 'xxh64', 'xxh32'] },
            'argon2-rust': '1.1',
            'lzma-rust2': '0.16',
        }),
    ],
};
