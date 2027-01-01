import cpp from '@crossbind/extension-cpp';
import openssl from '@crossbind/extension-openssl';
import zlib from '@crossbind/extension-zlib';
import { cmake } from 'crossbind/kit';

// On wasm curl's own engine has no sockets: easy_perform hands every transfer to assets/crossbind_fetch.c, and the multi
// interface's calls go to assets/crossbind_fetch_multi.c, which runs a handle's transfers through easy_perform, one after another.
const onWasm = (code) => `#ifdef __EMSCRIPTEN__\n${code}#endif\n`;
const instead = (find, call) => ({ files: ['lib/multi.c'], find, replace: `#ifdef __EMSCRIPTEN__\n${call}#else\n${find}#endif\n` });
const after = (file, find, code) => ({ files: [file], find, replace: `${find}${code}` });
const before = (file, find, code) => ({ files: [file], find, replace: `${code}${find}` });
const FETCH_EDITS = [
    after('lib/multihandle.h', 'struct Curl_multi {\n', onWasm('  struct crossbind_multi_xfer *crossbind_xfers; /* crossbind_fetch_multi.c */\n')),
    before('lib/multi.c', 'CURLMcode curl_multi_add_handle(CURLM *m, CURL *curl)\n{', `${onWasm('#include "crossbind_fetch_multi.c"\n')}\n`),
    instead('      mresult = Curl_multi_add_handle(m, data);\n', '      mresult = crossbind_multi_add(m, data);\n'),
    instead('      mresult = Curl_multi_remove_handle(m, data);\n', '      mresult = crossbind_multi_remove(m, data);\n'),
    instead('    mresult = multi_perform(m, running_handles);\n', '    mresult = crossbind_multi_perform(m, running_handles);\n'),
    ...['FALSE', 'TRUE'].map((isPoll) => instead(`    mresult = multi_wait(m, extra_fds, extra_nfds, timeout_ms, ret, ${isPoll});\n`, '    mresult = crossbind_multi_wait(ret);\n')),
    before(
        'lib/multi.c',
        '    if(Curl_uint32_bset_first(&multi->msgsent, &mid)) {\n      struct Curl_easy *data = Curl_multi_get_easy(multi, mid);\n',
        onWasm('    msg_result = crossbind_multi_info_read(multi, msgs_in_queue);\n    if(!msg_result)\n'),
    ),
    before('lib/multi.c', '  if(CURL_MAPI_ENTER(&guard, m, multi_cleanup, &mresult)) {\n', onWasm('  if(crossbind_multi_is_busy(m))\n    return CURLM_RECURSIVE_API_CALL;\n')),
    after(
        'lib/multi.c',
        '  if(CURL_MAPI_ENTER(&guard, m, multi_cleanup, &mresult)) {\n    struct Curl_multi *multi = m;\n    void *entry;\n    uint32_t mid;\n',
        onWasm('    crossbind_multi_forget(multi);\n'),
    ),
    before('lib/easy.c', 'static CURLcode easy_perform(struct Curl_easy *data, bool events)\n{', `${onWasm('#include "crossbind_fetch.c"\n')}\n`),
    after(
        'lib/easy.c',
        '  if(data->multi) {\n    failf(data, "easy handle already used in multi handle");\n    return CURLE_FAILED_INIT;\n  }\n',
        onWasm('  return crossbind_fetch_perform(data);\n'),
    ),
];

// Android and Apple's systems have a zlib, and on wasm the browser decompresses what fetch gets.
const WITHOUT_OUR_ZLIB = ['wasm', 'android', 'ios', 'macos'];

export default (options) => ({
    name: 'curl',
    contract: 13,
    root: import.meta.dirname,
    ...(options === undefined ? {} : { options }),
    features: { tools: false },
    extensions: ({ platform }) => [
        cpp({
            // curl/easy.h and its siblings rely on CURL_EXTERN and the types curl/curl.h defines before including them.
            headerPrelude: ['curl/curl.h'],
            publicHeaders: [
                'curl/curl.h', 'curl/curlver.h', 'curl/easy.h', 'curl/multi.h', 'curl/urlapi.h', 'curl/options.h', 'curl/header.h',
                'curl/websockets.h', 'curl/curl_crossbind.h',
            ],
        }),
        openssl(),
        ...(WITHOUT_OUR_ZLIB.includes(platform) ? [] : [zlib()]),
    ],
    library: {
        passEnv: ['CURL_*'],
        packages: {
            wasm: '@crossbind/extension-curl-wasm',
            wasi: '@crossbind/extension-curl-wasi',
            android: '@crossbind/extension-curl-android',
            ios: '@crossbind/extension-curl-ios',
            macos: '@crossbind/extension-curl-darwin',
            linux: '@crossbind/extension-curl-linux',
            linuxmusl: '@crossbind/extension-curl-linuxmusl',
            windows: '@crossbind/extension-curl-win32',
        },
        // On Windows curl.h expects a DLL unless told the library is static.
        compileFlags: ({ platform }) => (platform === 'windows' ? ['-DCURL_STATICLIB'] : []),
        linkFlags: ({ platform }) => ({
            // Without IndexedDB support the fetch library opens no database while the module starts.
            wasm: ['-s', 'FETCH', '-sFETCH_SUPPORT_INDEXEDDB=0'],
            // The zlib of the macOS SDK, and what curl asks for the system's proxies once it has IPv6. CMake would collapse a
            // repeated -framework.
            macos: ['-lz', '-Wl,-framework,SystemConfiguration', '-Wl,-framework,CoreFoundation'],
            // Winsock, the CNG random source, the certificate store and the adapter list.
            windows: ['-lws2_32', '-lbcrypt', '-ladvapi32', '-lcrypt32', '-liphlpapi'],
        })[platform],
        programs: ({ features }) => (features.tools ? ['curl'] : []),
        recipe: {
            source: ({ version }) => `https://curl.se/download/curl-${version}.tar.gz`,
            sha256: '879678355aba249bff88332d297dae28c606dbd435720faa52d166c2abf15ef4',
            edits: ({ platform }) => (platform === 'wasm' ? FETCH_EDITS : []),
            copyToSource: ({ platform }) => (platform === 'wasm' ? {
                'assets/crossbind_fetch.c': 'lib/crossbind_fetch.c',
                'assets/crossbind_fetch_request.c': 'lib/crossbind_fetch_request.c',
                'assets/crossbind_fetch_multi.c': 'lib/crossbind_fetch_multi.c',
            } : {}),
            // The typed forms of variadic calls crossbind adds (see the header).
            copyToPackage: { 'include/curl/curl_crossbind.h': 'include/curl/curl_crossbind.h' },
            args: ({ platform, libType, features, deps: { openssl: tls, zlib: z } }) => [
                `-DBUILD_STATIC_LIBS=${libType === 'static' ? 'ON' : 'OFF'}`,
                // unix-cache.cmake: the SDKs are newer than the systems curl is to run on, so their declarations cannot tell.
                ...(['ios', 'macos'].includes(platform) ? ['-D_CURL_PREFILL=ON'] : []),
                // LDAP stays off as on every other platform, although these would provide it.
                ...(['macos', 'windows'].includes(platform) ? ['-DCURL_DISABLE_LDAP=ON'] : []),
                // TLS through OpenSSL, as everywhere else: curl leaves both off on Windows unless asked.
                ...(platform === 'windows' ? ['-DCURL_USE_SCHANNEL=OFF', '-DCURL_USE_OPENSSL=ON'] : []),
                // No threads for the threaded resolver and no sun_path in wasi-libc's sockaddr_un; the CA comes by CURLOPT_CAINFO.
                ...(platform === 'wasi' ? ['-DENABLE_THREADED_RESOLVER=OFF', '-DENABLE_UNIX_SOCKETS=OFF', '-DCURL_CA_BUNDLE=none', '-DCURL_CA_PATH=none'] : []),
                ...(tls ? [
                    `-DOPENSSL_INCLUDE_DIR=${tls.dir}/include`, `-DOPENSSL_SSL_LIBRARY=${tls.libs.ssl}`, `-DOPENSSL_CRYPTO_LIBRARY=${tls.libs.crypto}`,
                    // CMake's FindOpenSSL takes the MinGW libraries from these instead.
                    ...(platform === 'windows' ? [`-DSSL_EAY=${tls.libs.ssl}`, `-DLIB_EAY=${tls.libs.crypto}`] : []),
                ] : []),
                ...(z ? [`-DZLIB_INCLUDE_DIR=${z.dir}/include`, `-DZLIB_LIBRARY=${z.libs.z}`, `-DZLIB_LIBRARY_RELEASE=${z.libs.z}`] : []),
                // The browser makes the wasm build's connections, over IPv6 too.
                ...(platform === 'wasm' ? ['-DENABLE_IPV6=OFF'] : []),
                `-DBUILD_CURL_EXE=${features.tools ? 'ON' : 'OFF'}`,
                '-DBUILD_EXAMPLES=OFF', '-DBUILD_LIBCURL_DOCS=OFF', '-DBUILD_TESTING=OFF', '-DENABLE_CURL_MANUAL=OFF',
                '-DENABLE_NETRC=OFF', '-DCURL_USE_LIBPSL=OFF', '-DENABLE_NTLMWB=OFF',
            ],
            build: cmake,
        },
    },
});
