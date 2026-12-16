import cpp from '@crossbind/extension-cpp';

// The source example library, compiled into the project that lists it: one package for every platform.
export default function libSource(options) {
    return {
        name: 'lib-source',
        contract: 13,
        root: import.meta.dirname,
        library: { prebuilt: false, nativeDir: 'src/native' },
        // Its headers are C and C++'s, which cpp binds.
        extensions: [cpp()],
        ...(options === undefined ? {} : { options }),
    };
}
