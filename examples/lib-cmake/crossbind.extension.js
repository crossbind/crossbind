// The CMake example library: one package for every platform.
export default function libCmake(options) {
    return {
        name: 'lib-cmake',
        contract: 11,
        root: import.meta.dirname,
        library: { package: '@crossbind/example-lib-cmake' },
        ...(options === undefined ? {} : { options }),
    };
}
