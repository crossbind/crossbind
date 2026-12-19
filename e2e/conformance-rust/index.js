import rust from '@crossbind/extension-rust';

// The conformance kit's Rust library, compiled into the project that lists it: one package for every platform.
export default function conformanceRust(options) {
    return {
        name: 'conformance-rust',
        contract: 13,
        // Rust builds no WASI yet.
        platforms: ['wasm', 'android', 'ios', 'macos', 'linux', 'linuxmusl', 'windows'],
        root: import.meta.dirname,
        // Its users' projects link it through rust.
        extensions: [rust({
            crate: '.',
            vectors: [
                { of: 'i32', name: 'ConfRsIntVector' },
                { of: 'f64', name: 'ConfRsF64Vector' },
                { of: 'bool', name: 'ConfRsBoolVector' },
            ],
        })],
        library: { prebuilt: false, libName: ['confrust'] },
        ...(options === undefined ? {} : { options }),
    };
}
