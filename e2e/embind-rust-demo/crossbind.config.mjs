// A Rust package: crossbind builds this crate for each platform with cargo and stages the .a as a
// normal prebuilt - no per-project build script.
export default {
    platforms: ['wasm', 'android', 'ios', 'macos', 'linux', 'linuxmusl', 'windows'],
};
