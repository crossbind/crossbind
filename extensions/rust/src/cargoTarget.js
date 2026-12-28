// Keys use the SDK and ABI names of the archives. A new machine must opt in to a
// triple explicitly, even when its platform already builds Rust for other CPUs.
const triples = new Map([
    ['wasm/wasm32', 'wasm32-unknown-emscripten'],
    ['wasm/wasm64', 'wasm32-unknown-emscripten'],
    ['ios/iphoneos', 'aarch64-apple-ios'],
    ['ios/iphonesimulator', 'aarch64-apple-ios-sim'],
    ['android/arm64-v8a', 'aarch64-linux-android'],
    ['android/x86_64', 'x86_64-linux-android'],
    ['android/armeabi-v7a', 'armv7-linux-androideabi'],
    ['darwin/x64', 'x86_64-apple-darwin'],
    ['darwin/arm64', 'aarch64-apple-darwin'],
    ['linux/x64', 'x86_64-unknown-linux-gnu'],
    ['linux/arm64', 'aarch64-unknown-linux-gnu'],
    ['linuxmusl/x64', 'x86_64-unknown-linux-musl'],
    ['linuxmusl/arm64', 'aarch64-unknown-linux-musl'],
    ['freebsd/x64', 'x86_64-unknown-freebsd'],
    ['win32/x64', 'x86_64-pc-windows-gnullvm'],
    ['win32/arm64', 'aarch64-pc-windows-gnullvm'],
]);

export function cargoTripleFor({ platform, arch }) {
    return triples.get(platform + '/' + arch) ?? null;
}

// What `rustc --print native-static-libs` asks the final link to add for a Rust staticlib.
// The other platforms' toolchains link these by themselves.
const RUST_STD_LIBS = {
    linux: ['-lgcc_s', '-lutil', '-lrt', '-lpthread', '-lm', '-ldl'],
    linuxmusl: ['-lgcc_s'],
    // Preserve rustc's order and repeated libraries for the FreeBSD static archive.
    freebsd: [
        '-lexecinfo', '-lpthread', '-lgcc_s', '-lc', '-lm', '-lrt', '-lpthread', '-lrt', '-lutil',
        '-lexecinfo', '-lkvm', '-lmemstat', '-lkvm', '-lutil', '-lprocstat', '-lrt', '-ldevstat',
    ],
    win32: ['-lkernel32', '-lntdll', '-luserenv', '-lws2_32', '-ldbghelp', '-lsynchronization', '-lunwind'],
};

export function rustStdLibsFor(target) {
    return RUST_STD_LIBS[target.platform] ?? [];
}
