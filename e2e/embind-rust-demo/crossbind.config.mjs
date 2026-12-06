import rust from '@crossbind/extension-rust/crossbind.extension.js';

// A Rust package: crossbind builds this crate for each platform with cargo and stages the .a as a
// normal prebuilt - no per-project build script.
export default {
    general: {
        name: 'demo',
    },
    extensions: [
        // Cargo.toml is in this directory; standalone vector classes are declared here (code stays plain Rust).
        rust({ crate: '.', vectors: [{ of: 'i32', name: 'RustIntVector' }] }),
    ],
    export: {
        libName: ['demo'],
    },
    paths: {
        config: import.meta.url,
        // The repository: the build sees embind-rs and the rust extension.
        base: '../..',
        output: 'dist',
    },
};
