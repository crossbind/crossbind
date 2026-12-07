import cpp from '@crossbind/extension-cpp/crossbind.extension.js';

// @crossbind/port-expat: a library, its package for each platform linking what that package's package.json names.
export default function expat(options) {
    return {
        name: 'expat',
        contract: 11,
        root: import.meta.dirname,
        library: {
            platforms: {
                wasm: '@crossbind/port-expat-wasm',
                wasi: '@crossbind/port-expat-wasi',
                android: '@crossbind/port-expat-android',
                ios: '@crossbind/port-expat-ios',
                darwin: '@crossbind/port-expat-darwin',
                linux: '@crossbind/port-expat-linux',
                linuxmusl: '@crossbind/port-expat-linuxmusl',
                win32: '@crossbind/port-expat-win32',
            },
        },
        // Its public headers and what SWIG needs to read them, which cpp applies to its headers alone.
        extensions: () => [cpp({
            publicHeaders: ['expat.h'],
            // expat.h declares its limit setters (XML_SetBillionLaughsAttackProtection*,
            // XML_SetAllocTracker*) only when XML_DTD or XML_GE is set, which expat_config.h does.
            headerPrelude: ['expat_config.h'],
        })],
        ...(options === undefined ? {} : { options }),
    };
}
