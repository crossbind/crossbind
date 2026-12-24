import matrix from '@crossbind/example-lib-prebuilt-matrix';
import libSource from '@crossbind/example-lib-source';
import libCmake from '@crossbind/example-lib-cmake';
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
import { conformanceCpp } from '@crossbind/conformance/config.mjs';
import cpp from '@crossbind/extension-cpp';

export default {
    name: 'crossbind-example-backend-nodejs-wasm',
    output: 'node',
    platforms: ['wasm'],
    linkFlags: ['-sJSPI'],
    extensions: [
        // The conformance kit's headers need a prelude and an ignored declaration on every leg.
        // Standalone builds bridge every header on this list; the conformance kit's C++
        // surface rides along from its own workspace package.
        // The lib-source and lib-cmake templates, and GDAL, are called from headers of this fixture's own:
        // src/native is shared with fixtures that do not depend on them.
        cpp({ ...conformanceCpp, headerDir: ['src/native', 'src/templates', 'src/gdal', '../conformance/native'] }),
        matrix(),
        libSource(),
        libCmake(),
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
    ],
};
