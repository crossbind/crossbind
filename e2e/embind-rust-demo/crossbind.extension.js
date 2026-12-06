import rust from '@crossbind/extension-rust/crossbind.extension.js';

// The embind-rust demo library: one package for every platform.
export default function embindRustDemo(options) {
    return {
        name: 'embind-rust-demo',
        contract: 11,
        // Rust builds no WASI yet.
        platforms: ['wasm', 'android', 'ios', 'darwin', 'linux', 'linuxmusl', 'win32'],
        root: import.meta.dirname,
        // Its users' projects link it through rust.
        extensions: () => [rust()],
        library: { package: '@crossbind/embind-rust-demo' },
        ...(options === undefined ? {} : { options }),
    };
}
