import matrix from '@crossbind/example-lib-prebuilt-matrix';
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
import embindRustDemo from '@crossbind/embind-rust-demo';
import conformanceRust from '@crossbind/conformance-rust';
import { conformanceCpp } from '@crossbind/conformance/config.mjs';
import cargo from '@crossbind/extension-cargo';
import cpp from '@crossbind/extension-cpp';

export default {
    name: 'crossbind-e2e-web-esbuild',
    output: 'browser',
    platforms: ['wasm'],
    threading: 'mt',
    linkFlags: ['-sJSPI'],
    extensions: [
        // The conformance kit's headers need a prelude and an ignored declaration on every leg.
        // The conformance kit's header lives in its own workspace package; listing its dir
        // here feeds both SWIG's -I and the CMake HEADER_DIR pipe.
        cpp({ ...conformanceCpp, headerDir: ['src/native', '../conformance/native'] }),
        matrix(),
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
        embindRustDemo(),
        conformanceRust(),
        // Direct crate imports (`import { Uuid } from 'cargo:uuid'`) + upstream crates for
        // the app-local geo_surface.rs - both bridged from crate sources, no crossbind package.
        cargo({
            uuid: { version: '1', features: ['v4'] },
            geo: '0.29',
            wkt: '0.11',
            semver: '1',
            regex: '1',
            'xxhash-rust': { version: '0.8', features: ['xxh3', 'xxh64', 'xxh32'] },
            'argon2-rust': '1.1',
            'lzma-rust2': '0.16',
        }),
    ],
    // No -sJSPI here: this playground builds the mt (pthreads) browser runtime,
    // and JSPI cannot ride along (pthread-mailbox suspends throw SuspendError in
    // Chromium; Playwright's Firefox has no JSPI API). The bridge generator guards
    // the shared CurlProbe.run_JSPI out of this build.
};
