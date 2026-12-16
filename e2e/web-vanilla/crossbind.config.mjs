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
import cpp from '@crossbind/extension-cpp';

export default {
    name: 'crossbind-e2e-web-vanilla',
    output: 'browser',
    platforms: ['wasm'],
    threading: 'mt',
    linkFlags: ['-sJSPI'],
    extensions: [
        // The conformance kit's headers need a prelude and an ignored declaration on every leg.
        // The conformance kit's header lives in its own workspace package; the standalone
        // build bridges every .h found on this list. src/remote calls GDAL, which the
        // fixtures that share src/native do not link.
        cpp({ ...conformanceCpp, headerDir: ['src/native', 'src/remote', '../conformance/native'] }),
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
    // No -sJSPI here: this playground builds the mt (pthreads) browser runtime,
    // and JSPI cannot ride along (pthread-mailbox suspends throw SuspendError in
    // Chromium; Playwright's Firefox has no JSPI API). The bridge generator guards
    // the shared CurlProbe.run_JSPI out; the e2e calls CurlProbe.run in the worker.
};
