import cpp from '@crossbind/extension-cpp';
import { cmake } from 'crossbind/kit';

// On the web libwebp takes its SSE code through Emscripten, but 1.6.0 still counts the instruction sets from before it had
// AVX2, so it leaves SSE2 out, and it asks for a macro that Emscripten no longer defines.
const WASM_EDITS = [
    { files: ['cmake/cpu.cmake'], find: 'if(EMSCRIPTEN AND ${I_SIMD} GREATER_EQUAL 2)\n    break()', replace: 'if(EMSCRIPTEN AND NOT I_SIMD MATCHES "^[12]$")\n    continue()' },
    { files: ['src/dsp/cpu.c'], find: 'defined(EMSCRIPTEN)', replace: 'defined(__EMSCRIPTEN__)' },
];

export default (options) => ({
    name: 'webp',
    contract: 13,
    root: import.meta.dirname,
    ...(options === undefined ? {} : { options }),
    features: { tools: false },
    extensions: [cpp({ publicHeaders: ['webp/decode.h', 'webp/encode.h', 'webp/types.h', 'webp/demux.h', 'webp/mux.h'] })],
    library: {
        packages: {
            wasm: '@crossbind/extension-webp-wasm',
            wasi: '@crossbind/extension-webp-wasi',
            android: '@crossbind/extension-webp-android',
            ios: '@crossbind/extension-webp-ios',
            macos: '@crossbind/extension-webp-darwin',
            linux: '@crossbind/extension-webp-linux',
            linuxmusl: '@crossbind/extension-webp-linuxmusl',
            windows: '@crossbind/extension-webp-win32',
        },
        libName: ['webpmux', 'webpdemux', 'webp', 'sharpyuv'],
        programs: ({ features }) => (features.tools ? ['cwebp', 'dwebp', 'webpinfo'] : []),
        recipe: {
            source: ({ version }) => `https://storage.googleapis.com/downloads.webmproject.org/releases/webp/libwebp-${version}.tar.gz`,
            sha256: 'e4ab7009bf0629fd11982d4c2aa83964cf244cffba7347ecd39019a9e38c4564',
            edits: ({ platform }) => (platform === 'wasm' ? WASM_EDITS : []),
            args: ({ platform, features, libType, threading }) => [
                ...(platform === 'wasm' ? ['-DWEBP_ENABLE_SIMD=ON'] : []),
                ...(libType === 'shared' ? ['-DBUILD_STATIC_LIBS=OFF'] : []),
                // Without threads its worker's job runs in the caller only when the build says so.
                ...(threading === 'st' ? ['-DWEBP_USE_THREAD=OFF'] : []),
                ...['CWEBP', 'DWEBP', 'WEBPINFO'].map((name) => `-DWEBP_BUILD_${name}=${features.tools ? 'ON' : 'OFF'}`),
                ...['GIF2WEBP', 'IMG2WEBP', 'VWEBP', 'WEBPMUX', 'EXTRAS', 'ANIM_UTILS'].map((name) => `-DWEBP_BUILD_${name}=OFF`),
            ],
            build: cmake,
        },
    },
});
