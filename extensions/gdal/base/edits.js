// What crossbind changes in GDAL's sources. One that finds nothing stops the build.
export const EDITS = [
    // libiconv names its functions apart from a system's own.
    {
        files: ['port/cpl_recode_iconv.cpp'],
        find: ' iconv_open',
        replace: ' libiconv_open',
    },
    {
        files: ['port/cpl_recode_iconv.cpp'],
        find: '        iconv',
        replace: '        libiconv',
    },
    {
        files: ['port/cpl_recode_iconv.cpp'],
        find: '#include <iconv.h>',
        replace: '# include <iconv.h>\nextern "C" {\n    extern __attribute__((__visibility__("default"))) iconv_t libiconv_open (const char* tocode, const char* fromcode);\n    extern __attribute__((__visibility__("default"))) size_t libiconv (iconv_t cd,  ICONV_CPP_CONST char* * inbuf, size_t *inbytesleft, char* * outbuf, size_t *outbytesleft);\n}',
    },
    // No bindings of GDAL's own.
    {
        files: ['gdal.cmake'],
        find: '  add_subdirectory(swig)',
        replace: '',
    },
    // Xcode links no library without a source.
    {
        files: ['gdal.cmake'],
        find: 'add_library(${GDAL_LIB_TARGET_NAME} gcore/gdal.h)',
        replace: 'add_library(${GDAL_LIB_TARGET_NAME} gcore/gdal.h gcore/gdal_empty_file.cpp)',
    },
    // The __wasi__ ones leave every other platform upstream's body: wasi has no processes and no mkstemp.
    {
        files: ['port/cpl_spawn.cpp'],
        find: '#include "cpl_port.h"\n#include "cpl_spawn.h"',
        replace: '#include "cpl_port.h"\n#include "cpl_spawn.h"\n\n/* WASI: no processes on WASI - every spawn entry point fails\n   cleanly instead of referencing fork/exec/wait. */\n#ifdef __wasi__\n#include "cpl_error.h"\n\nint CPLSpawn(const char *const *, VSILFILE *, VSILFILE *, int bDisplayErr)\n{\n    if (bDisplayErr)\n        CPLError(CE_Failure, CPLE_NotSupported, "CPLSpawn not supported on WASI");\n    return -1;\n}\n\nCPLSpawnedProcess *CPLSpawnAsync(int (*)(CPL_FILE_HANDLE, CPL_FILE_HANDLE),\n                                 const char *const *, int, int, int, char **)\n{\n    CPLError(CE_Failure, CPLE_NotSupported, "CPLSpawnAsync not supported on WASI");\n    return nullptr;\n}\n\nCPL_PID CPLSpawnAsyncGetChildProcessId(CPLSpawnedProcess *) { return -1; }\nint CPLSpawnAsyncFinish(CPLSpawnedProcess *, int, int) { return -1; }\nCPL_FILE_HANDLE CPLSpawnAsyncGetInputFileHandle(CPLSpawnedProcess *) { return -1; }\nCPL_FILE_HANDLE CPLSpawnAsyncGetOutputFileHandle(CPLSpawnedProcess *) { return -1; }\nCPL_FILE_HANDLE CPLSpawnAsyncGetErrorFileHandle(CPLSpawnedProcess *) { return -1; }\nvoid CPLSpawnAsyncCloseInputFileHandle(CPLSpawnedProcess *) {}\nvoid CPLSpawnAsyncCloseOutputFileHandle(CPLSpawnedProcess *) {}\nvoid CPLSpawnAsyncCloseErrorFileHandle(CPLSpawnedProcess *) {}\nint CPLPipeRead(CPL_FILE_HANDLE, void *, int) { return FALSE; }\nint CPLPipeWrite(CPL_FILE_HANDLE, const void *, int) { return FALSE; }\n\n#else /* !__wasi__ */',
    },
    {
        files: ['port/cpl_spawn.cpp'],
        find: '    return p->ferr;\n}',
        replace: '    return p->ferr;\n}\n\n#endif /* !__wasi__ */',
    },
    {
        files: ['port/cpl_vsil_unix_stdio_64.cpp'],
        find: '    int fd = mkstemp(osTmpFilename.data());',
        replace: '#ifdef __wasi__\n    // wasi-libc has no mkstemp; take the plain-path fallback below\n    int fd = -1;\n#else\n    int fd = mkstemp(osTmpFilename.data());\n#endif',
    },
    {
        files: ['apps/gdalalg_external.cpp'],
        find: '#include "gdalalg_external.h"\n#include "gdalalg_materialize.h"',
        replace: '#include "gdalalg_external.h"\n\n/* WASI: the external subcommand launches child processes, which do not\n   exist on WASI - fail cleanly instead. */\n#ifdef __wasi__\n#include "cpl_error.h"\n\nGDALExternalAlgorithmBase::~GDALExternalAlgorithmBase() = default;\n\nbool GDALExternalAlgorithmBase::Run(const std::vector<std::string> &,\n                                    std::vector<GDALArgDatasetValue> &,\n                                    const std::string &, GDALArgDatasetValue &)\n{\n    CPLError(CE_Failure, CPLE_NotSupported,\n             "External pipeline steps are not supported on WASI");\n    return false;\n}\n\nGDALExternalRasterOrVectorAlgorithm::~GDALExternalRasterOrVectorAlgorithm() =\n    default;\nGDALExternalRasterAlgorithm::~GDALExternalRasterAlgorithm() = default;\nGDALExternalVectorAlgorithm::~GDALExternalVectorAlgorithm() = default;\n\n#else /* !__wasi__ */\n#include "gdalalg_materialize.h"',
    },
    {
        files: ['apps/gdalalg_external.cpp'],
        find: '//! @endcond',
        replace: '//! @endcond\n\n#endif /* !__wasi__ */',
    },
    // A single-threaded Emscripten build cannot start the worker a pool job waits for: a job runs where it is submitted.
    {
        files: ['port/cpl_worker_thread_pool.cpp'],
        find: /^(bool CPLWorkerThreadPool::SubmitJob\(std::function<void\(\)> task\)\n\{\n)/m,
        replace: '$1#if defined(__EMSCRIPTEN__) && !defined(__EMSCRIPTEN_PTHREADS__)\n    task();\n    return true;\n#endif\n',
    },
    {
        files: ['port/cpl_worker_thread_pool.cpp'],
        find: /^(bool CPLWorkerThreadPool::SubmitJobs\(CPLThreadFunc pfnFunc,\n\s+const std::vector<void \*> &apData\)\n\{\n)/m,
        replace: '$1#if defined(__EMSCRIPTEN__) && !defined(__EMSCRIPTEN_PTHREADS__)\n    for (void *pData : apData)\n        pfnFunc(pData);\n    return !apData.empty();\n#endif\n',
    },
    // wasi-sdk 34's libc++ no longer has std::strtoull here; the global name is portable.
    {
        files: ['alg/zonal.cpp', 'apps/gdal_create.cpp', 'apps/gdalalg_vsi_sozip.cpp', 'frmts/airsar/airsardataset.cpp', 'frmts/basisu_ktx2/basisudataset.cpp', 'frmts/basisu_ktx2/ktx2dataset.cpp', 'frmts/e57/e57driver.cpp', 'frmts/grib/gribdataset.cpp', 'frmts/gtiff/gtiffdataset_read.cpp', 'frmts/jp2kak/jp2kakdataset.cpp', 'frmts/jpegxl/jpegxl.cpp', 'frmts/netcdf/netcdfmultidim.cpp', 'frmts/nitf/nitffile.cpp', 'frmts/pds/pds4dataset.cpp', 'frmts/tiledb/tiledbdense.cpp', 'frmts/tiledb/tiledbmultidim.cpp', 'frmts/tiledb/tiledbmultidimarray.cpp', 'frmts/tiledb/tiledbsparse.cpp', 'frmts/vrt/vrtmultidim.cpp', 'frmts/vrt/vrtrasterband.cpp', 'frmts/zarr/vsikerchunk_json_ref.cpp', 'frmts/zarr/vsikerchunk_parquet_ref.cpp', 'frmts/zarr/zarr_array.cpp', 'frmts/zarr/zarr_v2_array.cpp', 'frmts/zarr/zarr_v3_array.cpp', 'gcore/gdalpamrasterband.cpp', 'ogr/ogrsf_frmts/gpkg/ogrgeopackagetablelayer.cpp', 'ogr/ogrsf_frmts/pds/ogrpdsdatasource.cpp', 'port/cpl_minizip_zip.cpp', 'port/cpl_vsil_cache.cpp', 'port/cpl_vsil_curl.cpp', 'port/cpl_vsil_stdin.cpp'],
        find: 'std::strtoull',
        replace: 'strtoull',
    },
    // libc++ no longer includes <atomic> here by itself.
    {
        files: ['apps/gdalalg_raster_tile.h'],
        find: '#include <limits>',
        replace: '#include <atomic>\n#include <limits>',
    },
    // MinGW's sys/stat.h includes <io.h>, which libopencad's dwg folder would shadow.
    {
        files: ['ogr/ogrsf_frmts/cad/libopencad/CMakeLists.txt'],
        find: ' ${CMAKE_CURRENT_SOURCE_DIR}/dwg)',
        replace: ')',
    },
    // Opening the geocoding cache registered every driver, which kept all of them in the link of an app that registers its own.
    {
        files: ['ogr/ogr_geocoding.cpp'],
        find: '        if (GDALGetDriverCount() == 0)\n            GDALAllRegister();\n',
        replace: '',
    },
];

// emcc has no cpuid.
const onWasm = (find, code) => ({ files: ['port/cpl_cpu_features.cpp'], find, replace: `#ifdef __wasm__\n    ${code}\n#else\n    ${find}\n#endif` });
export const WASM_EDITS = [
    onWasm('CPL_CPUID(1, cpuinfo);', 'cpuinfo[0]=0;cpuinfo[1]=0;cpuinfo[2]=0;cpuinfo[3]=0;'),
    onWasm('__asm__("xgetbv" : "=a"(nXCRLow), "=d"(nXCRHigh) : "c"(0));', 'nXCRLow = 0; nXCRHigh = 0;'),
    onWasm('bCPLHasAVX2 = CPLHaveRuntimeAVX() && __builtin_cpu_supports("avx2");', 'bCPLHasAVX2 = false;'),
];

// GDAL 3.13.4 hands the transfers of its network file systems to a thread of their own. WASI and a single-threaded
// Emscripten build cannot start one, and with pthreads the wait for it never ends. The caller runs them, as up to 3.13.3.
const onCaller = (find, replace) => ({ files: ['port/cpl_vsil_curl.cpp'], find, replace });
export const CALLER_TRANSFER_EDITS = [
    onCaller('    m_runThread =\n        std::make_unique<std::thread>(&VSICurlFilesystemHandlerBase::Run, this);\n', ''),
    onCaller(/^(void VSICurlFilesystemHandlerBase::Perform\(CURL \*easyHandle\)\n\{\n)[^]*?^\}/m, '$1    Perform(std::vector<CURL *>{easyHandle});\n}'),
    onCaller(/^(void VSICurlFilesystemHandlerBase::Perform\(std::vector<CURL \*> easyHandles\)\n\{\n)[^]*?^\}/m, `$1    thread_local std::unique_ptr<CURLM, decltype(&VSICURLMultiCleanup)> multi(VSICURLMultiInit(), &VSICURLMultiCleanup);
    for (CURL *easyHandle : easyHandles)
        curl_multi_add_handle(multi.get(), easyHandle);
    VSICURLMultiPerform(multi.get());
    for (CURL *easyHandle : easyHandles)
        curl_multi_remove_handle(multi.get(), easyHandle);
}`),
    // That thread's debug output needs its handles; the one CPLHTTPSetOptions() sets prints without them.
    onCaller(/^ {4}\/\/ Override the debug output function\.\n[^]*?^ {4}\}\n/m, ''),
];
