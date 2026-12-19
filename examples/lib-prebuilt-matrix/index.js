import cpp from '@crossbind/extension-cpp';

// The matrix example library, one package for every platform.
export default function matrix(options) {
    return {
        name: 'matrix',
        contract: 13,
        root: import.meta.dirname,
        library: { libName: ['crossbind-example-lib-prebuilt-matrix'] },
        // Its headers are C and C++'s, which cpp binds.
        extensions: [cpp()],
        ...(options === undefined ? {} : { options }),
    };
}
