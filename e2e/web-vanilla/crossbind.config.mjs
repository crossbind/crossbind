import matrix from '@crossbind/example-lib-prebuilt-matrix/crossbind.extension.js';
import curl from '@crossbind/port-curl/crossbind.extension.js';
import expat from '@crossbind/port-expat/crossbind.extension.js';
import gdal from '@crossbind/port-gdal/crossbind.extension.js';
import geos from '@crossbind/port-geos/crossbind.extension.js';
import geotiff from '@crossbind/port-geotiff/crossbind.extension.js';
import iconv from '@crossbind/port-iconv/crossbind.extension.js';
import openssl from '@crossbind/port-openssl/crossbind.extension.js';
import proj from '@crossbind/port-proj/crossbind.extension.js';
import spatialite from '@crossbind/port-spatialite/crossbind.extension.js';
import sqlite3 from '@crossbind/port-sqlite3/crossbind.extension.js';
import tiff from '@crossbind/port-tiff/crossbind.extension.js';
import webp from '@crossbind/port-webp/crossbind.extension.js';
import zlib from '@crossbind/port-zlib/crossbind.extension.js';
import embindRustDemo from '@crossbind/embind-rust-demo/crossbind.extension.js';
import conformanceRust from '@crossbind/conformance-rust/crossbind.extension.js';
import { conformanceCpp } from '@crossbind/conformance/config.mjs';
import cpp from '@crossbind/extension-cpp/crossbind.extension.js';

export default {
    general: {
        name: 'crossbind-e2e-web-vanilla',
    },
    extensions: [
        // The conformance kit's headers need a prelude and an ignored declaration on every leg.
        // The conformance kit's header lives in its own workspace package; the standalone
        // build bridges every .h found on this list. src/remote calls GDAL, which the
        // fixtures that share src/native do not link.
        cpp({ ...conformanceCpp, paths: { header: ['src/native', 'src/remote', '../conformance/native'] } }),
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
    ],
    paths: {
        config: import.meta.url,
        base: '../..', /* Delete this line for create-crossbind */
        output: 'dist',
    },
    // No -sJSPI here: this playground builds the mt (pthreads) browser runtime,
    // and JSPI cannot ride along (pthread-mailbox suspends throw SuspendError in
    // Chromium; Playwright's Firefox has no JSPI API). The bridge generator guards
    // the shared CurlProbe.run_JSPI out; the e2e calls CurlProbe.run in the worker.
};
