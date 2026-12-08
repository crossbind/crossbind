import curl from '@crossbind/extension-curl/crossbind.extension.js';
import embindRustDemo from '@crossbind/embind-rust-demo/crossbind.extension.js';
import conformanceRust from '@crossbind/conformance-rust/crossbind.extension.js';
import expat from '@crossbind/extension-expat/crossbind.extension.js';
import gdal from '@crossbind/extension-gdal/crossbind.extension.js';
import geos from '@crossbind/extension-geos/crossbind.extension.js';
import geotiff from '@crossbind/extension-geotiff/crossbind.extension.js';
import iconv from '@crossbind/extension-iconv/crossbind.extension.js';
import openssl from '@crossbind/extension-openssl/crossbind.extension.js';
import proj from '@crossbind/extension-proj/crossbind.extension.js';
import spatialite from '@crossbind/extension-spatialite/crossbind.extension.js';
import sqlite3 from '@crossbind/extension-sqlite3/crossbind.extension.js';
import tiff from '@crossbind/extension-tiff/crossbind.extension.js';
import webp from '@crossbind/extension-webp/crossbind.extension.js';
import zlib from '@crossbind/extension-zlib/crossbind.extension.js';
import { conformanceCpp } from '@crossbind/conformance/config.mjs';
import cpp from '@crossbind/extension-cpp/crossbind.extension.js';

export default {
    general: {
        name: 'crossbind-e2e-web-vite',
    },
    extensions: [
        // The conformance kit's headers need a prelude and an ignored declaration on every leg.
        // The conformance kit's header lives in its own workspace package; listing its dir
        // here feeds both SWIG's -I and the CMake HEADER_DIR pipe.
        cpp({ ...conformanceCpp, paths: { header: ['src/native', '../conformance/native'] } }),
        curl(),
        embindRustDemo(),
        conformanceRust(),
        // expat(),
        // gdal(),
        // geos(),
        // geotiff(),
        // iconv(),
        // openssl(),
        // proj(),
        // spatialite(),
        // sqlite3(),
        // tiff(),
        // webp(),
        // zlib(),
    ],
    paths: {
        config: import.meta.url,
        base: '../..', /* Delete this line for create-crossbind */
    },
    target: {
        runtime: 'mt',
    },
};
