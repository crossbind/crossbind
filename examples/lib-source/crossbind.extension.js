// The source example library, compiled into the project that lists it: one package for every platform.
export default function libSource(options) {
    return {
        name: 'lib-source',
        contract: 10,
        root: import.meta.dirname,
        library: { package: '@crossbind/example-lib-source' },
        ...(options === undefined ? {} : { options }),
    };
}
