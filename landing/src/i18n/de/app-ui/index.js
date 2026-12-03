import curl from './curl.js';
import expat from './expat.js';
import gdal from './gdal.js';
import geos from './geos.js';
import geotiff from './geotiff.js';
import iconv from './iconv.js';
import jpegturbo from './jpegturbo.js';
import lerc from './lerc.js';
import openssl from './openssl.js';
import proj from './proj.js';
import shared from './shared.js';
import spatialite from './spatialite.js';
import sqlite3 from './sqlite3.js';
import tiff from './tiff.js';
import webp from './webp.js';
import zlib from './zlib.js';
import zstd from './zstd.js';

// What the demo apps say (src/apps/), in one: the frame they share, then each library's apps.
export default { ...shared, ...curl, ...expat, ...gdal, ...geos, ...geotiff, ...iconv, ...jpegturbo, ...lerc, ...openssl, ...proj, ...spatialite, ...sqlite3, ...tiff, ...webp, ...zlib, ...zstd };
