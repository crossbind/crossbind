import cpp from '@crossbind/extension-cpp/crossbind.extension.js';

// The CMake example library: one package for every platform.
export default function libCmake(options) {
    return {
        name: 'lib-cmake',
        contract: 11,
        root: import.meta.dirname,
        library: { package: '@crossbind/example-lib-cmake' },
        // Its headers are C and C++'s, which cpp binds.
        extensions: () => [cpp()],
        ...(options === undefined ? {} : { options }),
    };
}
