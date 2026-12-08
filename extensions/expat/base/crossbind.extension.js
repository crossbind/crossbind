import cpp from '@crossbind/extension-cpp/crossbind.extension.js';

// @crossbind/extension-expat: a library, its package for each platform linking what that package's package.json names.
export default function expat(options) {
    return {
        name: 'expat',
        contract: 11,
        root: import.meta.dirname,
        library: {
            platforms: {
                wasm: '@crossbind/extension-expat-wasm',
                wasi: '@crossbind/extension-expat-wasi',
                android: '@crossbind/extension-expat-android',
                ios: '@crossbind/extension-expat-ios',
                darwin: '@crossbind/extension-expat-darwin',
                linux: '@crossbind/extension-expat-linux',
                linuxmusl: '@crossbind/extension-expat-linuxmusl',
                win32: '@crossbind/extension-expat-win32',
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
