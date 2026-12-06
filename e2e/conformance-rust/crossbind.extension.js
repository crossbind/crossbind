import rust from '@crossbind/extension-rust/crossbind.extension.js';

// The conformance kit's Rust library: one package for every platform.
export default function conformanceRust(options) {
    return {
        name: 'conformance-rust',
        contract: 10,
        // Rust builds no WASI yet.
        platforms: ['wasm', 'android', 'ios', 'darwin', 'linux', 'linuxmusl', 'win32'],
        root: import.meta.dirname,
        // Its users' projects link it through rust.
        extensions: () => [rust()],
        library: { package: '@crossbind/conformance-rust' },
        ...(options === undefined ? {} : { options }),
    };
}
