import language from './src/language.js';

// Rust as crossbind binds and builds it: what makes a file, an import, a package and a key of packages Rust's, and the
// steps of a build that take them. crossbind brings it; only crossbind's own extensions give a language.
export default function rust() {
    return {
        name: 'rust',
        contract: 6,
        root: import.meta.dirname,
        language,
    };
}
