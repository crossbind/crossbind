import cpp from '@crossbind/extension-cpp/crossbind.extension.js';

// The source example library, compiled into the project that lists it: one package for every platform.
export default function libSource(options) {
    return {
        name: 'lib-source',
        contract: 11,
        root: import.meta.dirname,
        library: { package: '@crossbind/example-lib-source' },
        // Its headers are C and C++'s, which cpp binds.
        extensions: () => [cpp()],
        ...(options === undefined ? {} : { options }),
    };
}
