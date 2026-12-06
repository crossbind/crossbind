import language from './src/language.js';

const OPTIONS = ['crate', 'vectors'];

// Rust as crossbind binds and builds it: what makes a file, an import and a package Rust's, and the steps of a build
// that take them. A project that has Rust lists it, or a library or cargo brings it; a Rust package lists it with its
// crate's folder, as rust({ crate: '.' }) does, and the vector classes it binds.
export default function rust(options) {
    const unknown = Object.keys(options ?? {}).find((key) => !OPTIONS.includes(key));
    if (unknown !== undefined) throw new Error(`crossbind: rust takes crate and vectors, not '${unknown}'.`);
    return {
        name: 'rust',
        contract: 11,
        root: import.meta.dirname,
        language,
        ...(options === undefined ? {} : { options }),
    };
}
