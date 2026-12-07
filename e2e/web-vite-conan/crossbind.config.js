import conan from '@crossbind/extension-conan/crossbind.extension.js';
import cpp from '@crossbind/extension-cpp/crossbind.extension.js';

export default {
    general: {
        name: 'crossbind-e2e-web-vite-conan',
    },
    extensions: [
        cpp(),
        // libpng requires zlib, so zlib links either way; it is declared to be importable too.
        conan({
            zlib: '1.3.2',
            libpng: '1.6.58',
            fmt: '12.2.0',
        }),
    ],
    paths: {
        config: import.meta.url,
        base: '../..', /* Delete this line for create-crossbind */
    },
};
