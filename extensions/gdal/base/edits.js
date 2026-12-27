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

// WASI and a single-threaded Emscripten build start no thread. What GDAL would hand to one, the caller does.
const inCaller = (file, find, replace) => ({ files: [file], find, replace });
export const ONE_THREAD_EDITS = [
    // A pool's job runs where it is submitted, and a number of threads asked for starts none.
    inCaller('port/cpl_worker_thread_pool.cpp', /^(bool CPLWorkerThreadPool::SubmitJob\(std::function<void\(\)> task\)\n\{\n)/m, '$1    task();\n    return true;\n'),
    inCaller('port/cpl_worker_thread_pool.cpp', /^(bool CPLWorkerThreadPool::SubmitJobs\(CPLThreadFunc pfnFunc,\n\s+const std::vector<void \*> &apData\)\n\{\n)/m, '$1    for (void *pData : apData)\n        pfnFunc(pData);\n    return !apData.empty();\n'),
    inCaller('gcore/gdal_thread_pool.cpp', '    return std::max(nThreads, 1);', '    return 1;'),
    // Whoever still asks for a thread goes on without one, so the line on stderr would only alarm.
    inCaller('port/cpl_multiproc.cpp', /^(CPLJoinableThread \*CPLCreateJoinableThread\(CPLThreadFunc pfnMain,\n\s+void \*pThreadArg\)\n\n\{\n)/m, '$1    CPLDebug("CPL", "CPLCreateJoinableThread() failed: no threads");\n    return nullptr;\n'),
    inCaller('alg/gdalwarpoperation.cpp', /^(CPLErr GDALWarpOperation::ChunkAndWarpMulti\([^)]*\)\n\n\{\n)/m, '$1    return ChunkAndWarpImage(nDstXOff, nDstYOff, nDstXSize, nDstYSize);\n'),
    inCaller('frmts/zarr/zarrdriver.cpp', 'std::launch::async', 'std::launch::deferred'),
    inCaller('frmts/wms/gdalwmscache.cpp', 'm_hThread = CPLCreateJoinableThread(CleanCacheThread, this);', 'CleanCacheThread(this);'),
    inCaller('port/cpl_vsil_s3.cpp', '#if defined(CPL_MULTIPROC_STUB)', '#if 1'),
    // Each observer's raster goes into the sum at once: a queue would hold all of them until the last is done.
    inCaller('alg/viewshed/cumulative.cpp', '                    m_datasetQueue.push(std::move(dstDs));', `                {
                    const uint8_t *srcP = static_cast<uint8_t *>(
                        dstDs->GetInternalHandle("MEMORY1"));
                    m_finalBuf.resize(m_extent.size());
                    for (size_t i = 0; i < m_finalBuf.size(); ++i)
                        m_finalBuf[i] += srcP[i];
                }`),
    inCaller('alg/viewshed/cumulative.cpp', '    std::thread sum([this] { rollupRasters(); });\n', ''),
    inCaller('alg/viewshed/cumulative.cpp', 'sum.join();', 'rollupRasters();'),
    // A GeoPackage's rows are read one batch after the other, none of them ahead, and those with gaps in their
    // numbers from where the reader without gaps has stopped.
    inCaller('ogr/ogrsf_frmts/gpkg/ogrgeopackagetablelayer.cpp', 'const auto GetThreadsAvailable = []()\n    {\n', 'const auto GetThreadsAvailable = []()\n    {\n        return 1;\n'),
    inCaller('ogr/ogrsf_frmts/gpkg/ogrgeopackagetablelayer.cpp', /^(int OGRGeoPackageTableLayer::GetNextArrowArrayAsynchronous\([^)]*\)\n\{\n)/m, `$1    if (!m_bEOF && m_poQueryStatement == nullptr && m_iNextShapeId > 0)
        SetNextByIndex(m_iNextShapeId);
    return OGRGeoPackageLayer::GetNextArrowArray(stream, out_array);
`),
    // A streamed file is downloaded piece by piece, each time its reader has used up what came.
    ...[
        ['    void Reset();\n', `    void Reset();

    void Reserve(size_t nSize)
    {
        if (nSize <= nCapacity - nLength)
            return;
        const size_t nData = nLength;
        const size_t nNewCapacity = std::max(2 * nCapacity, nData + nSize);
        GByte *pabyNew = static_cast<GByte *>(CPLMalloc(nNewCapacity));
        Read(pabyNew, nData);
        CPLFree(pabyBuffer);
        pabyBuffer = pabyNew;
        nCapacity = nNewCapacity;
        nOffset = 0;
        nLength = nData;
    }

`],
        ['    void StartDownload();\n', `    CURLM *m_hMultiHandle = nullptr;
    CURL *m_hCurlHandle = nullptr;
    struct curl_slist *m_psHeaders = nullptr;
    void StartDownload();
    void ContinueDownload();
`],
        ['        const size_t nFree = oRingBuffer.GetCapacity()', '        oRingBuffer.Reserve(nSize);\n        const size_t nFree = oRingBuffer.GetCapacity()'],
        [/^ {4}void \*old_handler = CPLHTTPIgnoreSigPipe\(\);\n {4}CURLcode eRet = curl_easy_perform\(hCurlHandle\);\n[^]*?curl_slist_free_all\(headers\);\n/m, `    m_hCurlHandle = hCurlHandle;
    m_psHeaders = headers;
    m_hMultiHandle = curl_multi_init();
    curl_multi_add_handle(m_hMultiHandle, hCurlHandle);
}

void VSICurlStreamingHandle::ContinueDownload()
{
    int nRunning = !bAskDownloadEnd;
    while (nRunning && oRingBuffer.GetSize() == 0)
    {
        if (curl_multi_perform(m_hMultiHandle, &nRunning) != CURLM_OK)
            nRunning = 0;
        if (nRunning && oRingBuffer.GetSize() == 0)
            curl_multi_poll(m_hMultiHandle, nullptr, 0, 1000, nullptr);
    }
    if (nRunning)
        return;

    int nMessages = 0;
    const CURLMsg *psMessage = curl_multi_info_read(m_hMultiHandle, &nMessages);
    const CURLcode eRet =
        psMessage ? psMessage->data.result : CURLE_ABORTED_BY_CALLBACK;
    CURL *hCurlHandle = m_hCurlHandle;
    curl_multi_remove_handle(m_hMultiHandle, hCurlHandle);
    curl_multi_cleanup(m_hMultiHandle);
    curl_slist_free_all(m_psHeaders);
`],
        ['hThread = CPLCreateJoinableThread(VSICurlDownloadInThread, this);', 'VSICurlDownloadInThread(this);'],
        ['    if (hThread)\n', '    if (bDownloadInProgress)\n'],
        ['CPLCondWait(hCondProducer, hRingBufferMutex);', 'ContinueDownload();'],
    ].map(([find, replace]) => inCaller('port/cpl_vsil_curl_streaming.cpp', find, replace)),
];

// Emscripten: calls that wait take turns on one thread and share what is thread_local. These two have to be each call's
// own, as GDAL's thread local storage is: the first refused a file that another call was opening, the second let one VRT
// end the pool of files that others read from.
export const WAITING_EDITS = [
    inCaller('gcore/gdaldataset.cpp', /^#ifdef _WIN32\n(\/\/ Currently thread_local [^\n]*\nstatic void FreeAntiRecursionOpen)/m, '#if 1\n$1'),
    inCaller('gcore/gdalproxypool.cpp', 'static thread_local int refCountOfDisabledRefCount = 0;', `static int &RefCountOfDisabledRefCount()
{
    constexpr int CTLS_DATASETPOOL = CTLS_MAX - 1;
    void *pCount = CPLGetTLS(CTLS_DATASETPOOL);
    if (!pCount)
    {
        pCount = CPLCalloc(1, sizeof(int));
        CPLSetTLS(CTLS_DATASETPOOL, pCount, TRUE);
    }
    return *static_cast<int *>(pCount);
}
#define refCountOfDisabledRefCount RefCountOfDisabledRefCount()`),
];
