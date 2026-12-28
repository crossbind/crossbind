// node e2e/platform-harmony/run.mjs [--ohos] [--doctor]
// --doctor checks the selected native tools without producing libraries or a HAP.
import { execFileSync } from 'node:child_process';
import { statSync } from 'node:fs';
import { dirname, join, resolve } from 'node:path';

const cwd = import.meta.dirname;
const run = (file, args) => execFileSync(file, args, { cwd, stdio: 'inherit', timeout: 90000 });
const args = process.argv.slice(2);
if (args.some(arg => !['--ohos', '--doctor'].includes(arg)) || new Set(args).size !== args.length) {
    console.error('Usage: node e2e/platform-harmony/run.mjs [--ohos] [--doctor]');
    process.exit(1);
}
const doctor = args.includes('--doctor');
const target = args.includes('--ohos');
const work = target ? 'dist/arm64-v8a' : 'dist/host';
const options = ['-S', 'entry/src/main/cpp', '-B', work, '-DCMAKE_BUILD_TYPE=Release'];
let cmake = 'cmake';
const file = path => statSync(path, { throwIfNoEntry: false })?.isFile();

function check(name, program, flags, fix) {
    try {
        const output = execFileSync(program, flags, { cwd, stdio: 'pipe', timeout: 15000,
            env: { ...process.env, RUSTUP_AUTO_INSTALL: '0' } });
        const version = flags.includes('--version') ? output.toString().split('\n')[0] : '';
        if (program === cmake) {
            const [, major, minor] = version.match(/^cmake version (\d+)\.(\d+)/) ?? [];
            if (!(Number(major) > 3 || (major === '3' && Number(minor) >= 18))) throw new Error('Expected CMake 3.18 or later.');
        }
        if (doctor) console.log(['PASS', name, version].filter(Boolean).join(' '));
    } catch (error) {
        const detail = error.stderr?.toString().trim().split('\n')[0] || error.message;
        console.error(`${name} failed. ${fix} (${detail})`);
        process.exitCode = 1;
    }
}

// Asking rustc for its target-libdir also succeeds when std is absent or
// incompatible. Type-check the producer against the actual sysroot instead.
const rust = ['--edition=2024', '--crate-type=lib', '--emit=metadata', '-o', '-', '../platform-abi/producer.rs'];
const cpp = ['-std=c++17', '-fsyntax-only', '-I../platform-abi', 'entry/src/main/cpp/bridge.cpp'];

if (target) {
    const sysroot = process.env.OHOS_RUST_SYSROOT;
    const triple = 'aarch64-unknown-linux-ohos';
    if (sysroot) rust.push('--sysroot', resolve(sysroot));
    check('Rust ' + triple, 'rustc', [...rust, '--target', triple],
        'Use a matching Rust toolchain and target std, or set OHOS_RUST_SYSROOT to its sysroot.');
    const sdk = process.env.OHOS_NDK_HOME;
    const toolchain = sdk && resolve(sdk, 'build/cmake/ohos.toolchain.cmake');
    if (!toolchain || !file(toolchain)) {
        console.error('Set OHOS_NDK_HOME to the installed HarmonyOS SDK openharmony/native directory containing build/cmake/ohos.toolchain.cmake.');
        process.exit(1);
    }
    const ninja = resolve(sdk, 'build-tools/cmake/bin/ninja');
    cmake = resolve(sdk, 'build-tools/cmake/bin/cmake');
    check('HarmonyOS Ninja', ninja, ['--version'], 'Check the build tools in OHOS_NDK_HOME.');
    check('HarmonyOS arm64-v8a Node-API', resolve(sdk, 'llvm/bin/clang++'),
        ['--target=aarch64-linux-ohos', '--sysroot=' + resolve(sdk, 'sysroot'), '-DPROBE_NAME="cppprobe"', ...cpp],
        'Check the SDK Clang compiler and sysroot/usr/include/napi/native_api.h in OHOS_NDK_HOME.');
    options.push('-G', 'Ninja', '-DCMAKE_MAKE_PROGRAM=' + ninja, '-DCMAKE_TOOLCHAIN_FILE=' + toolchain,
        '-DOHOS_ARCH=arm64-v8a', '-DOHOS_PLATFORM=OHOS', '-DOHOS_RUST_SYSROOT=' + (sysroot ? resolve(sysroot) : ''));
} else {
    if (!['darwin', 'linux'].includes(process.platform)) throw new Error('The Node-API probe requires macOS or Linux.');
    const headers = resolve(process.env.NODE_INCLUDE_DIR ?? join(dirname(process.execPath), '../include/node'));
    if (!file(join(headers, 'node_api.h'))) {
        console.error('Set NODE_INCLUDE_DIR to the directory containing node_api.h.');
        process.exit(1);
    }
    check('Host Rust', 'rustc', rust, 'Put rustc supporting Rust 2024 on PATH.');
    check('Host Node-API 7', process.env.CXX || 'c++', ['-DPROBE_NODE', '-DNAPI_VERSION=7', '-I', headers, ...cpp],
        'Check CXX and the Node headers in NODE_INCLUDE_DIR.');
    options.push('-DPROBE_NODE_INCLUDE=' + headers);
}
check(target ? 'HarmonyOS CMake' : 'Host CMake', cmake, ['--version'],
    target ? 'Check the build tools in OHOS_NDK_HOME.' : 'Put CMake 3.18 or newer on PATH.');
if (doctor || process.exitCode) process.exit(process.exitCode ?? 0);
run(cmake, options);
run(cmake, ['--build', work, '--parallel', '2']);
if (!target) {
    for (let i = 0; i < 2; ++i) run(process.execPath, ['--expose-gc', 'host.mjs']);
}
