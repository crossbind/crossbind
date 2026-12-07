import cpp from '@crossbind/extension-cpp/crossbind.extension.js';

// @crossbind/port-curl: a library, its package for each platform linking what that package's package.json names.
export default function curl(options) {
    return {
        name: 'curl',
        contract: 11,
        root: import.meta.dirname,
        library: {
            platforms: {
                wasm: '@crossbind/port-curl-wasm',
                wasi: '@crossbind/port-curl-wasi',
                android: '@crossbind/port-curl-android',
                ios: '@crossbind/port-curl-ios',
                darwin: '@crossbind/port-curl-darwin',
                linux: '@crossbind/port-curl-linux',
                linuxmusl: '@crossbind/port-curl-linuxmusl',
                win32: '@crossbind/port-curl-win32',
            },
        },
        // Its public headers and what SWIG needs to read them, which cpp applies to its headers alone.
        extensions: () => [cpp({
            // curl/easy.h and its siblings rely on CURL_EXTERN and the types curl/curl.h defines before including them.
            headerPrelude: ['curl/curl.h'],
            publicHeaders: [
                'curl/curl.h', 'curl/curlver.h', 'curl/easy.h', 'curl/multi.h', 'curl/urlapi.h', 'curl/options.h', 'curl/header.h',
                'curl/websockets.h', 'curl/curl_crossbind.h',
            ],
        })],
        ...(options === undefined ? {} : { options }),
    };
}
