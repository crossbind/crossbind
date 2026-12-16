import cpp from '@crossbind/extension-cpp';

// The CMake example library, one package for every platform.
export default function libCmake(options) {
    return {
        name: 'lib-cmake',
        contract: 13,
        root: import.meta.dirname,
        library: { prebuilt: false, nativeDir: 'src/native' },
        // Its headers are C and C++'s, which cpp binds.
        extensions: [cpp()],
        ...(options === undefined ? {} : { options }),
    };
}
