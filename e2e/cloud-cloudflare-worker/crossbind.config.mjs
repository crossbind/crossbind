import expat from '@crossbind/extension-expat';
import iconv from '@crossbind/extension-iconv';
import sqlite3 from '@crossbind/extension-sqlite3';
import tiff from '@crossbind/extension-tiff';
import webp from '@crossbind/extension-webp';
import zlib from '@crossbind/extension-zlib';
import embindRustDemo from '@crossbind/embind-rust-demo';
import conformanceRust from '@crossbind/conformance-rust';
import gdal from '@crossbind/extension-gdal';
import geos from '@crossbind/extension-geos';
import geotiff from '@crossbind/extension-geotiff';
import openssl from '@crossbind/extension-openssl';
import proj from '@crossbind/extension-proj';
import spatialite from '@crossbind/extension-spatialite';
import { conformanceCpp } from '@crossbind/conformance/config.mjs';
import cpp from '@crossbind/extension-cpp';

export default {
    name: 'crossbind-e2e-cloud-cloudflare-worker',
    output: 'edge',
    platforms: ['wasm'],
    extensions: [
        // The conformance kit's headers need a prelude and an ignored declaration on every leg.
        // The conformance kit's header lives in its own workspace package; the standalone
        // build bridges every .h found on this list.
        cpp({ ...conformanceCpp, headerDir: ['src/native', '../conformance/native'] }),
        expat(),
        iconv(),
        sqlite3(),
        tiff(),
        webp(),
        zlib(),
        embindRustDemo(),
        conformanceRust(),
    ],
};
