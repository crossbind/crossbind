import rust from '@crossbind/extension-rust/crossbind.extension.js';

// The kit's Rust crate is a Rust package like e2e/embind-rust-demo: crossbind builds it per
// platform and stages the archive as a prebuilt, so every leg links it the same way.
export default {
    general: {
        name: 'confrust',
    },
    extensions: [
        rust({
            crate: '.',
            vectors: [
                { of: 'i32', name: 'ConfRsIntVector' },
                { of: 'f64', name: 'ConfRsF64Vector' },
                { of: 'bool', name: 'ConfRsBoolVector' },
            ],
        }),
    ],
    export: {
        libName: ['confrust'],
    },
    paths: {
        config: import.meta.url,
        base: '../..',
        output: 'dist',
    },
};
