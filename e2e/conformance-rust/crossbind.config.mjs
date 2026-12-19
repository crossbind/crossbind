// The kit's Rust crate is a Rust package like e2e/embind-rust-demo: crossbind builds it per
// platform and stages the archive as a prebuilt, so every leg links it the same way.
export default {
    platforms: ['wasm', 'android', 'ios', 'macos', 'linux', 'linuxmusl', 'windows'],
};
