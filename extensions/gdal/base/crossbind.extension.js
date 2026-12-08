import conan from '@crossbind/extension-conan/crossbind.extension.js';
import cpp from '@crossbind/extension-cpp/crossbind.extension.js';

const OPENJPEG = '2.5.3';

// @crossbind/extension-gdal: a library, its package for each platform linking what that package's package.json names.
export default function gdal(options) {
    return {
        name: 'gdal',
        contract: 11,
        root: import.meta.dirname,
        library: {
            platforms: {
                wasm: '@crossbind/extension-gdal-wasm',
                wasi: '@crossbind/extension-gdal-wasi',
                android: '@crossbind/extension-gdal-android',
                ios: '@crossbind/extension-gdal-ios',
                darwin: '@crossbind/extension-gdal-darwin',
                linux: '@crossbind/extension-gdal-linux',
                linuxmusl: '@crossbind/extension-gdal-linuxmusl',
                win32: '@crossbind/extension-gdal-win32',
            },
        },
        // What its prebuilt is built without, and with: one asked otherwise builds gdal from source in the project.
        features: {
            default: ['curl'],
            jpeg2000: {
                extensions: () => [conan({ openjpeg: OPENJPEG })],
                getBuildParams: (target, depPaths) => (depPaths.openjp2
                    ? ['-DGDAL_USE_OPENJPEG=ON', `-DOPENJPEG_INCLUDE_DIR=${depPaths.openjp2.header}/openjpeg-2.5`, `-DOPENJPEG_LIBRARY=${depPaths.openjp2.lib}`]
                    : []),
            },
            curl: { getOffBuildParams: () => ['-DGDAL_USE_CURL=OFF'] },
        },
        // Its public headers and what SWIG needs to read them, which cpp applies to its headers alone.
        extensions: () => [cpp({
            // GDAL's C API; its C++ headers come without a stable ABI.
            publicHeaders: [
                'gdal.h', 'gdal_alg.h', 'gdal_utils.h', 'gdalwarper.h', 'gdal_vrt.h', 'gdal_version.h', 'gdalalgorithm_c.h',
                'ogr_api.h', 'ogr_core.h', 'ogr_srs_api.h',
                'cpl_conv.h', 'cpl_error.h', 'cpl_string.h', 'cpl_vsi.h', 'cpl_progress.h', 'cpl_minixml.h',
            ],
            // Declared but never defined by GDAL (OGRStrdup, VRTAverageFilteredSource), or a name that only a
            // header macro maps onto the real symbol (GDALExtractRPCInfoV1 -> GDALExtractRPCInfoV2): their
            // bindings cannot link.
            ignoredDeclarations: {
                'gdal.h': ['GDALExtractRPCInfoV1'],
                'gdal_alg.h': ['GDALCreateRPCTransformerV1', 'RPCInfoV1ToMD'],
                'ogr_core.h': ['OGRStrdup'],
                'vrtdataset.h': ['VRTAverageFilteredSource'],
            },
            // GDAL keeps its C SRS API out of its own SWIG bindings, and VSIStatBufL is a typedef or a macro depending on
            // whether the platform defines VSI_STAT64_T: defined as itself, it keeps the name for every platform's compiler.
            swigPreamble: {
                'ogr_srs_api.h': ['#undef SWIG'],
                'cpl_vsi.h': ['#define VSI_STAT64_T VSI_STAT64_T'],
            },
        })],
        ...(options === undefined ? {} : { options }),
    };
}
