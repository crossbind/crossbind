import cpp from '@crossbind/extension-cpp';
import { cmake } from 'crossbind/kit';

export default (options) => ({
    name: 'expat',
    contract: 13,
    root: import.meta.dirname,
    ...(options === undefined ? {} : { options }),
    features: { tools: false },
    extensions: [cpp({
        publicHeaders: ['expat.h'],
        // expat.h declares its limit setters only when XML_DTD or XML_GE is set, which expat_config.h does.
        headerPrelude: ['expat_config.h'],
    })],
    library: {
        packages: {
            wasm: '@crossbind/extension-expat-wasm',
            wasi: '@crossbind/extension-expat-wasi',
            android: '@crossbind/extension-expat-android',
            ios: '@crossbind/extension-expat-ios',
            macos: '@crossbind/extension-expat-darwin',
            linux: '@crossbind/extension-expat-linux',
            linuxmusl: '@crossbind/extension-expat-linuxmusl',
            windows: '@crossbind/extension-expat-win32',
        },
        programs: ({ features }) => (features.tools ? ['xmlwf'] : []),
        recipe: {
            source: ({ version }) => `https://github.com/libexpat/libexpat/releases/download/R_${version.replaceAll('.', '_')}/expat-${version}.tar.gz`,
            sha256: 'b3e3fcbb629e4d357a9cc0af5b146b85959bcf1cefe87e529d2c0a9234be737f',
            args: ({ features }) => ['-DEXPAT_BUILD_TESTS=OFF', '-DEXPAT_BUILD_EXAMPLES=OFF', `-DEXPAT_BUILD_TOOLS=${features.tools ? 'ON' : 'OFF'}`],
            build: cmake,
        },
    },
});
