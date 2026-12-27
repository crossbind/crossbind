import curl from '@crossbind/extension-curl';
import embindRustDemo from '@crossbind/embind-rust-demo';
import conformanceRust from '@crossbind/conformance-rust';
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
import { conformanceCpp } from '@crossbind/conformance/config.mjs';
import cpp from '@crossbind/extension-cpp';

export default {
    name: 'crossbind-e2e-web-vite',
    output: 'browser',
    platforms: ['wasm'],
    threading: 'mt',
    linkFlags: ['-sJSPI'],
    extensions: [
        // The conformance kit's headers need a prelude and an ignored declaration on every leg.
        // The conformance kit's header lives in its own workspace package; listing its dir
        // here feeds both SWIG's -I and the CMake HEADER_DIR pipe.
        cpp({ ...conformanceCpp, headerDir: ['src/native', '../conformance/native'] }),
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
};
