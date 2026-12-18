import rust from '@crossbind/extension-rust';

// The embind-rust demo library, compiled into the project that lists it: one package for every platform.
export default function embindRustDemo(options) {
    return {
        name: 'embind-rust-demo',
        contract: 13,
        // Rust builds no WASI yet.
        platforms: ['wasm', 'android', 'ios', 'macos', 'linux', 'linuxmusl', 'windows'],
        root: import.meta.dirname,
        // Its users' projects link it through rust.
        extensions: [rust({ crate: '.', vectors: [{ of: 'i32', name: 'RustIntVector' }] })],
        library: { prebuilt: false, libName: ['demo'] },
        ...(options === undefined ? {} : { options }),
    };
}
