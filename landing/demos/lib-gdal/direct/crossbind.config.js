import gdal from '@crossbind/extension-gdal';

export default {
    name: 'gdaldirect',
    output: 'browser',
    platforms: ['wasm'],
    env: { SPATIALITE_LOAD: 'FALSE', OGR2OGR_USE_ARROW_API: 'NO', OGR_GPKG_NUM_THREADS: '1' },
    linkFlags: ['-Oz', '-sERROR_ON_UNDEFINED_SYMBOLS=0'],
    extensions: [gdal()],
    // Libraries left out of the link. GDAL's own code reaches them whichever drivers the
    // module registers (its network file systems reach curl and OpenSSL), so leaving out what
    // these examples never call keeps the wasm about 12 MB smaller. Calling into a library
    // left out aborts with "missing function". zstd stays in: the COG driver calls it even when it
    // writes Deflate. GEOS stays in too: a spatial filter makes OGR build a GEOS prepared
    // geometry.
    without: ['curl', 'spatialite', 'webp', 'lerc', 'jpegturbo', 'expat', 'iconv'],
};
