import gdal from '@crossbind/extension-gdal/crossbind.extension.js';

export default {
    general: { name: 'gdaldirect' },
    extensions: [gdal()],
    // Libraries left out of the link. GDAL's own code reaches them whichever drivers the
    // module registers (its network file systems reach curl and OpenSSL), so leaving out what
    // these examples never call keeps the wasm about 12 MB smaller. Calling into a library
    // left out aborts with "missing function". zstd stays in: the COG driver calls it even when it
    // writes Deflate. GEOS stays in too: a spatial filter makes OGR build a GEOS prepared
    // geometry.
    without: ['curl', 'openssl', 'spatialite', 'webp', 'Lerc', 'jpeg', 'expat', 'iconv'],
    paths: { config: import.meta.url },
    targetSpecs: [
        {
            platform: 'wasm',
            specs: {
                // SpatiaLite is left out of the link (without, above), and a
                // single-threaded build has no threads for GeoPackage or for the Arrow
                // path of ogr2ogr to use.
                env: {
                    SPATIALITE_LOAD: 'FALSE',
                    OGR2OGR_USE_ARROW_API: 'NO',
                    OGR_GPKG_NUM_THREADS: '1',
                },
                // -Oz: the smallest wasm for the page to download, GEOS included.
                binary: { emccFlags: ['-Oz'] },
            },
        },
    ],
};
