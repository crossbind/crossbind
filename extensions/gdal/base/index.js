import arrow from '@crossbind/extension-arrow';
import conan from '@crossbind/extension-conan';
import cpp from '@crossbind/extension-cpp';
import curl from '@crossbind/extension-curl';
import expat from '@crossbind/extension-expat';
import geos from '@crossbind/extension-geos';
import geotiff from '@crossbind/extension-geotiff';
import iconv from '@crossbind/extension-iconv';
import jpegturbo from '@crossbind/extension-jpegturbo';
import lerc from '@crossbind/extension-lerc';
import proj from '@crossbind/extension-proj';
import spatialite from '@crossbind/extension-spatialite';
import sqlite3 from '@crossbind/extension-sqlite3';
import tiff from '@crossbind/extension-tiff';
import webp from '@crossbind/extension-webp';
import zlib from '@crossbind/extension-zlib';
import zstd from '@crossbind/extension-zstd';
import { cmake, joinPrograms } from 'crossbind/kit';
import { CALLER_TRANSFER_EDITS, EDITS, ONE_THREAD_EDITS, WAITING_EDITS, WASM_EDITS } from './edits.js';

const COMMANDS = [
    'gdal', 'gdal_contour', 'gdal_create', 'gdal_footprint', 'gdal_grid', 'gdal_rasterize', 'gdal_translate', 'gdal_viewshed', 'gdaladdo',
    'gdalbuildvrt', 'gdaldem', 'gdalenhance', 'gdalinfo', 'gdallocationinfo', 'gdalmanage', 'gdalmdiminfo', 'gdalmdimtranslate',
    'gdalsrsinfo', 'gdaltindex', 'gdaltransform', 'gdalwarp', 'gnmanalyse', 'gnmmanage', 'nearblack', 'ogr2ogr', 'ogrinfo', 'ogrlineref',
    'ogrtindex', 'sozip',
];
const ON_WASI = [
    // Probes can't carry the trailing -lunwind; seed the stdc++ link check.
    '-D_TEST_LINK_STDCPP:INTERNAL=1',
    // Jail finds to the passed prefixes; host configs (Homebrew Arrow, ...) leak otherwise.
    '-DCMAKE_FIND_ROOT_PATH_MODE_PACKAGE=ONLY', '-DCMAKE_FIND_ROOT_PATH_MODE_LIBRARY=ONLY', '-DCMAKE_FIND_ROOT_PATH_MODE_INCLUDE=ONLY',
    // GPKG needs the explicit SQLITE pair or it stays silently disabled.
    '-DOGR_ENABLE_DRIVER_SQLITE=ON', '-DOGR_ENABLE_DRIVER_GPKG=ON',
];
// GDAL probes a Python interpreter though no bindings are built, which new CMake versions reject while cross-compiling.
const WITHOUT_PYTHON = ['-DCMAKE_DISABLE_FIND_PACKAGE_Python=ON', '-DBUILD_PYTHON_BINDINGS=OFF'];
// Where CMake finds one library, by the names GDAL's build has for it.
const found = (dep, args) => (dep ? args(dep) : []);
const archivesOf = (deps) => Object.values(deps).filter(Boolean).flatMap(({ libs }) => Object.values(libs));

export default (options) => ({
    name: 'gdal',
    contract: 13,
    root: import.meta.dirname,
    ...(options === undefined ? {} : { options }),
    // What its ready packages are built with.
    features: { curl: true, hdf5: false, jpeg2000: false, parquet: false, tools: false },
    extensions: ({ features }) => [
        cpp({
            // GDAL's C API; its C++ headers come without a stable ABI.
            publicHeaders: [
                'gdal.h', 'gdal_alg.h', 'gdal_utils.h', 'gdalwarper.h', 'gdal_vrt.h', 'gdal_version.h', 'gdalalgorithm_c.h', 'ogr_api.h',
                'ogr_core.h', 'ogr_srs_api.h', 'cpl_conv.h', 'cpl_error.h', 'cpl_string.h', 'cpl_vsi.h', 'cpl_progress.h', 'cpl_minixml.h',
            ],
            // Declared but never defined by GDAL, or a name that only a header macro maps onto the real symbol.
            ignoredDeclarations: {
                'gdal.h': ['GDALExtractRPCInfoV1'],
                'gdal_alg.h': ['GDALCreateRPCTransformerV1', 'RPCInfoV1ToMD'],
                'ogr_core.h': ['OGRStrdup'],
                'vrtdataset.h': ['VRTAverageFilteredSource'],
            },
            // GDAL keeps its C SRS API out of its own SWIG bindings, and VSIStatBufL is a typedef or a macro by platform.
            swigPreamble: { 'ogr_srs_api.h': ['#undef SWIG'], 'cpl_vsi.h': ['#define VSI_STAT64_T VSI_STAT64_T'] },
        }),
        ...(features.curl ? [curl()] : []),
        // Resolve z_errmsg from zlib before Apple's linker can pull the private copy from libturbojpeg.
        expat(), geos(), geotiff(), iconv(), zlib(), jpegturbo(), zstd(), lerc(), proj(), spatialite(), sqlite3(), tiff(), webp(),
        ...(features.jpeg2000 ? [conan({ openjpeg: '2.5.3' })] : []),
        // Its threads need pthread_setcancelstate, which Android has not. GDAL locks its calls itself.
        ...(features.hdf5 ? [conan({ hdf5: { version: '2.3.0', options: { enable_cxx: false, hl: false }, cmake: { HDF5_ENABLE_THREADS: false } } })] : []),
        ...(features.parquet ? [arrow()] : []),
    ],
    library: {
        passEnv: ['GDAL_*', 'CPL_*', 'OGR_*', 'VSI*'],
        packages: {
            wasm: '@crossbind/extension-gdal-wasm',
            wasi: '@crossbind/extension-gdal-wasi',
            android: '@crossbind/extension-gdal-android',
            ios: '@crossbind/extension-gdal-ios',
            macos: '@crossbind/extension-gdal-darwin',
            linux: '@crossbind/extension-gdal-linux',
            linuxmusl: '@crossbind/extension-gdal-linuxmusl',
            windows: '@crossbind/extension-gdal-win32',
        },
        data: { 'share/gdal': 'gdal' },
        env: ({ platform, threading }) => ({
            GDAL_DATA: '_CROSSBIND_DATA_PATH_/gdal',
            DXF_FEATURE_LIMIT_PER_BLOCK: '-1',
            GDAL_ENABLE_DEPRECATED_DRIVER_GTM: 'YES',
            CPL_LOG_ERRORS: 'ON',
            ...(platform === 'wasm' && { GDAL_NUM_THREADS: threading === 'st' ? '0' : '1' }),
            ...(platform === 'wasi' && { GDAL_CACHEMAX: '64' }),
        }),
        // GDAL reads XML through the libxml2 of Apple's SDKs, and asks Windows for its process's memory.
        // HDF5 reads the clock from winpthreads, which its recipe does not name.
        linkFlags: ({ platform, features }) => ({ macos: ['-lxml2'], ios: ['-lxml2'], windows: ['-lpsapi', ...(features.hdf5 ? ['-lwinpthread'] : [])] })[platform],
        bundled: [
            { name: 'libpng', version: '1.6.43', license: 'libpng-2.0', files: ['frmts/png/libpng/LICENSE'], notes: 'GDAL internal copy (GDAL_USE_PNG_INTERNAL)' },
            { name: 'giflib', version: '5.2.2', license: 'MIT', files: ['frmts/gif/giflib/COPYING'], notes: 'GDAL internal copy (GDAL_USE_GIF_INTERNAL)' },
            // Copies GDAL compiles in and its LICENSE.TXT leaves out.
            { name: 'json-c', version: '0.15', license: 'MIT', files: ['ogr/ogrsf_frmts/geojson/libjson/COPYING'] },
            { name: 'lerc-v1', license: 'Apache-2.0', files: ['frmts/mrf/LERCV1/LICENSE.TXT', 'frmts/mrf/LERCV1/NOTICE'] },
            { name: 'pmtiles', license: 'BSD-3-Clause', files: ['ogr/ogrsf_frmts/pmtiles/pmtiles/LICENSE'] },
            { name: 'fast_float', license: 'MIT', files: ['third_party/fast_float/LICENSE-MIT'] },
            { name: 'libdivide', version: '5.2.0', license: 'Zlib OR BSL-1.0', files: ['third_party/libdivide/LICENSE.txt'] },
            { name: 'argparse', license: 'MIT', files: ['apps/argparse/LICENSE'] },
            { name: 'fcstr', license: 'HPND-sell-variant', files: ['frmts/zarr/LICENSE_fcstr'], notes: 'from fontconfig' },
        ],
        programs: ({ features }) => (features.tools ? { gdal: COMMANDS } : {}),
        recipe: {
            source: ({ version }) => `https://github.com/OSGeo/gdal/releases/download/v${version}/gdal-${version}.tar.gz`,
            sha256: '5322358853bffd5d62f1123cfffb54197cfef71fb750fc5b5d549ad795f005ca',
            copyToSource: {
                'assets/gdal_empty_file.cpp': 'gcore/gdal_empty_file.cpp',
                // The licenses of two copies that carry them only inside their code.
                'assets/licenses/argparse.txt': 'apps/argparse/LICENSE',
                'assets/licenses/fcstr.txt': 'frmts/zarr/LICENSE_fcstr',
            },
            edits: ({ platform, threading }) => [
                ...EDITS, ...(platform === 'wasm' ? [...WASM_EDITS, ...WAITING_EDITS] : []), ...(['wasm', 'wasi'].includes(platform) ? CALLER_TRANSFER_EDITS : []),
                ...(threading === 'st' ? ONE_THREAD_EDITS : []),
            ],
            args: ({ platform, features, deps }) => [
                ...(platform === 'wasi' ? ON_WASI : []),
                ...(['wasm', 'wasi'].includes(platform) ? [] : WITHOUT_PYTHON),
                // ODBC stays off as on every other platform, although Windows would provide it.
                ...(platform === 'windows' ? ['-DGDAL_USE_ODBC=OFF'] : []),
                '-DBUILD_TESTING=OFF', '-DACCEPT_MISSING_SQLITE3_MUTEX_ALLOC=ON', '-DOGR_ENABLE_DRIVER_GPSBABEL=OFF',
                `-DGDAL_USE_HDF5=${deps.hdf5 ? 'ON' : 'OFF'}`, '-DGDAL_USE_HDFS=OFF', '-DGDAL_USE_OPENMP=OFF',
                ...found(deps.sqlite3, ({ dir, libs }) => [`-DSQLite3_INCLUDE_DIR=${dir}/include`, `-DSQLite3_LIBRARY=${libs.sqlite3}`]),
                ...found(deps.proj, ({ dir, libs }) => [`-DPROJ_INCLUDE_DIR=${dir}/include`, `-DPROJ_LIBRARY_RELEASE=${libs.proj}`]),
                ...found(deps.tiff, ({ dir, libs }) => [`-DTIFF_INCLUDE_DIR=${dir}/include`, `-DTIFF_LIBRARY_RELEASE=${libs.tiff}`]),
                ...found(deps.jpegturbo, ({ dir, libs }) => ['-DGDAL_USE_JPEG=ON', `-DJPEG_INCLUDE_DIR=${dir}/include`, `-DJPEG_LIBRARY_RELEASE=${libs.jpeg}`]),
                ...found(deps.zstd, ({ dir, libs }) => ['-DGDAL_USE_ZSTD=ON', `-DZSTD_INCLUDE_DIR=${dir}/include`, `-DZSTD_LIBRARY=${libs.zstd}`]),
                ...found(deps.lerc, ({ dir, libs }) => ['-DGDAL_USE_LERC=ON', `-DLERC_INCLUDE_DIR=${dir}/include`, `-DLERC_LIBRARY=${libs.Lerc}`]),
                ...found(deps.geotiff, ({ dir, libs }) => [`-DGEOTIFF_INCLUDE_DIR=${dir}/include`, `-DGEOTIFF_LIBRARY_RELEASE=${libs.geotiff}`]),
                ...found(deps.zlib, ({ dir, libs }) => [`-DZLIB_INCLUDE_DIR=${dir}/include`, `-DZLIB_LIBRARY_RELEASE=${libs.z}`]),
                ...found(deps.spatialite, ({ dir, libs }) => [`-DSPATIALITE_INCLUDE_DIR=${dir}/include`, `-DSPATIALITE_LIBRARY=${libs.spatialite}`]),
                ...found(deps.geos, ({ dir, libs }) => [`-DGEOS_INCLUDE_DIR=${dir}/include`, `-DGEOS_LIBRARY=${libs.geos_c}`]),
                ...found(deps.webp, ({ dir, libs }) => [`-DWEBP_INCLUDE_DIR=${dir}/include`, `-DWEBP_LIBRARY=${libs.webp}`]),
                ...found(deps.expat, ({ dir, libs }) => [`-DEXPAT_INCLUDE_DIR=${dir}/include`, `-DEXPAT_LIBRARY=${libs.expat}`]),
                ...found(deps.iconv, ({ dir, libs }) => [
                    `-DIconv_INCLUDE_DIR=${dir}/include`, `-DIconv_LIBRARY=${libs.iconv}`,
                    // On Windows GDAL finds no iconv without libiconv's separate libcharset.
                    ...(platform === 'windows' ? [`-DIconv_CHARSET_LIBRARY=${libs.charset}`] : []),
                ]),
                `-DGDAL_USE_CURL=${deps.curl ? 'ON' : 'OFF'}`,
                ...found(deps.curl, ({ dir, libs }) => [
                    `-DCURL_INCLUDE_DIR=${dir}/include`, `-DCURL_LIBRARY=${libs.curl}`,
                    // A static curl must be compiled against as one on Windows, or its calls expect a DLL.
                    ...(platform === 'windows' ? ['-DCURL_USE_STATIC_LIBS=ON'] : []),
                ]),
                ...found(deps.openjpeg, ({ dir, libs }) => ['-DGDAL_USE_OPENJPEG=ON', `-DOPENJPEG_INCLUDE_DIR=${dir}/include/openjpeg-2.5`, `-DOPENJPEG_LIBRARY=${libs.openjp2}`]),
                ...found(deps.hdf5, ({ dir, libs }) => [
                    '-DHDF5_NO_FIND_PACKAGE_CONFIG_FILE=ON', '-DHDF5_USE_STATIC_LIBRARIES=ON',
                    // Its recipe calls it libhdf5 on Windows.
                    `-DHDF5_C_INCLUDE_DIR=${dir}/include`, `-DHDF5_hdf5_LIBRARY_RELEASE=${Object.values(libs)[0]}`,
                ]),
                `-DGDAL_USE_ARROW=${deps.arrow ? 'ON' : 'OFF'}`, `-DGDAL_USE_PARQUET=${deps.arrow ? 'ON' : 'OFF'}`, '-DGDAL_USE_ARROWDATASET=OFF', '-DGDAL_USE_ARROWCOMPUTE=OFF',
                ...found(deps.arrow, ({ dir }) => [
                    `-DArrow_DIR=${dir}/lib/cmake/Arrow`, `-DParquet_DIR=${dir}/lib/cmake/Parquet`, '-DARROW_USE_STATIC_LIBRARIES=ON',
                    // By the names Arrow's own files look for it.
                    `-DZSTD_ROOT=${deps.zstd.dir}`, `-DZSTD_LIB=${deps.zstd.libs.zstd}`,
                ]),
                `-DBUILD_APPS=${features.tools ? 'ON' : 'OFF'}`,
                // A static archive does not say what it needs: every one of them at the end of the programs' links.
                ...(features.tools ? [`-DCMAKE_CXX_STANDARD_LIBRARIES=${[...archivesOf(deps), ...(platform === 'wasi' ? ['-lwasi-emulated-signal', '-lwasi-emulated-process-clocks', '-lwasi-emulated-mman', '-lwasi-emulated-getpid'] : [])].join(' ')}`] : []),
            ],
            buildEnv: {
                CFLAGS: '-DRENAME_INTERNAL_LIBTIFF_SYMBOLS',
                CPPFLAGS: '-DRENAME_INTERNAL_LIBTIFF_SYMBOLS',
                EMCC_CFLAGS: '-DRENAME_INTERNAL_LIBTIFF_SYMBOLS',
            },
            build(context) {
                cmake(context);
                if (context.features.tools) joinPrograms(context, { into: 'gdal', target: 'gdal_app', dir: 'apps', commands: COMMANDS });
            },
        },
    },
});
