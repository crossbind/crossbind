// The matrix example library: one package for every platform.
export default function matrix(options) {
    return {
        name: 'matrix',
        contract: 10,
        root: import.meta.dirname,
        library: { package: '@crossbind/example-lib-prebuilt-matrix' },
        ...(options === undefined ? {} : { options }),
    };
}
