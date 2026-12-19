import conan from '@crossbind/extension-conan';
import cpp from '@crossbind/extension-cpp';

export default {
    name: 'crossbind-e2e-web-vite-conan',
    output: 'browser',
    platforms: ['wasm'],
    extensions: [
        cpp(),
        // libpng requires zlib, so zlib links either way; it is declared to be importable too.
        conan({
            zlib: '1.3.2',
            libpng: '1.6.58',
            fmt: '12.2.0',
        }),
    ],
};
