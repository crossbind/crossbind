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
        name: 'crossbind-example-backend-nodejs-wasm',
    },
    extensions: [
        // The conformance kit's headers need a prelude and an ignored declaration on every leg.
        // The conformance kit's header lives in its own workspace package; the standalone
        // build bridges every .h found on this list.
        cpp({ ...conformanceCpp, paths: { header: ['src/native', '../conformance/native'] } }),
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
    targetSpecs: [
        {
            platform: 'wasm',
            specs: {
                binary: {
                    emccFlags: ['-sJSPI'],
                }
            }
        }
    ],
    target: {
        runtime: 'mt',
    },
};
