import cpp from '@crossbind/extension-cpp';
import { cmake } from 'crossbind/kit';

export default (options) => ({
    name: 'lerc',
    contract: 13,
    root: import.meta.dirname,
    ...(options === undefined ? {} : { options }),
    extensions: [cpp({ publicHeaders: ['Lerc_c_api.h', 'Lerc_types.h'] })],
    library: {
        packages: {
            wasm: '@crossbind/extension-lerc-wasm',
            wasi: '@crossbind/extension-lerc-wasi',
            android: '@crossbind/extension-lerc-android',
            ios: '@crossbind/extension-lerc-ios',
            macos: '@crossbind/extension-lerc-darwin',
            linux: '@crossbind/extension-lerc-linux',
            linuxmusl: '@crossbind/extension-lerc-linuxmusl',
            windows: '@crossbind/extension-lerc-win32',
        },
        libName: ['Lerc'],
        // On Windows Lerc_c_api.h imports its functions from a DLL unless told the library is static.
        compileFlags: ({ platform }) => (platform === 'windows' ? ['-DLERC_STATIC'] : []),
        recipe: {
            source: ({ version }) => `https://github.com/Esri/lerc/archive/refs/tags/v${version}.tar.gz`,
            sha256: '38daedd29f8ad4648fe7176a5a0a846b6b9472d26ada08c626dde899cece0806',
            // Huffman's trailing decoder read-ahead word is counted in the blob but never written.
            edits: [{ files: ['src/LercLib/fpl_EsriHuffman.cpp'], find: '(unsigned char *)malloc(numBytes + 1)', replace: '(unsigned char *)calloc(numBytes + 1, 1)' }],
            build: cmake,
        },
    },
});
