import { execFileSync } from 'node:child_process';
import fs from 'node:fs';
import { dirname, join, resolve } from 'node:path';

const triple = 'aarch64-unknown-linux-ohos';
const napiHeaders = ['node_api.h', 'node_api_types.h', 'js_native_api.h', 'js_native_api_types.h'];
const file = path => fs.statSync(path, { throwIfNoEntry: false })?.isFile();

function directory(settings, key, fallback) {
    const value = settings?.[key] || process.env['CROSSBIND_' + key] || process.env[key] || fallback;
    if (!value) return;
    if (typeof value !== 'string' || /[;\r\n\0]/.test(value)) throw new Error('Invalid path for ' + key);
    return resolve(value);
}

export function ndk(settings) {
    const root = directory(settings, 'OHOS_NDK_HOME');
    const toolchain = root && join(root, 'build/cmake/ohos.toolchain.cmake');
    if (!toolchain || !file(toolchain)) {
        throw new Error('Set OHOS_NDK_HOME to the SDK openharmony/native directory containing build/cmake/ohos.toolchain.cmake.');
    }
    return {
        root, toolchain,
        cmake: join(root, 'build-tools/cmake/bin/cmake'),
        ninja: join(root, 'build-tools/cmake/bin/ninja'),
        cxx: join(root, 'llvm/bin/clang++'),
        readelf: join(root, 'llvm/bin/llvm-readelf'),
    };
}

function execute(tool, args, input) {
    return execFileSync(tool, args, {
        input, timeout: 15000, stdio: 'pipe', env: { ...process.env, RUSTUP_AUTO_INSTALL: '0' },
    }).toString();
}

function rustTools(settings, target) {
    const sysroot = target && directory(settings, 'OHOS_RUST_SYSROOT');
    const flags = target ? ['--target', triple] : [];
    if (sysroot) flags.push('--sysroot', sysroot);
    try {
        const rust = execute('rustc', ['--version', '--verbose']);
        // --print target-libdir succeeds even when the target's std is missing.
        execute('rustc', ['--edition=2024', '--crate-type=lib', '--emit=metadata', '-o', '-', ...flags, '-'], '');
        return { rust, sysroot };
    } catch (error) {
        const message = target ? 'Rust ' + triple + ' needs matching target std or OHOS_RUST_SYSROOT.' : 'Host Rust needs edition 2024.';
        throw new Error(message + ' ' + (error.stderr?.toString().split('\n')[0] || error.message), { cause: error });
    }
}

function hostTools(settings) {
    if (!['darwin', 'linux'].includes(process.platform)) throw new Error('The Node-API check requires macOS or Linux.');
    const include = directory(settings, 'NODE_INCLUDE_DIR', join(dirname(process.execPath), '../include/node'));
    const inputs = napiHeaders.map(name => join(include, name));
    if (!inputs.every(file)) throw new Error('Set NODE_INCLUDE_DIR to the Node headers containing node_api.h and js_native_api.h.');
    const cxx = process.env.CXX || 'c++';
    execute(cxx, ['-std=c++17', '-fsyntax-only', '-DNAPI_VERSION=7', '-I', include, '-x', 'c++', '-'], '#include <node_api.h>\n');
    return { inputs, include, cxx, cmake: 'cmake', make: execute('make', ['--version']).split('\n')[0] };
}

// The SDK entry point also imports common definitions and Node-API headers.
// Track the ones supplied by this SDK, without requiring a particular release layout.
export function targetHeaders(include) {
    return ['napi/native_api.h', 'napi/common.h', ...napiHeaders].map(name => join(include, name)).filter(file);
}

function targetTools(settings) {
    const sdk = ndk(settings);
    const sysroot = join(sdk.root, 'sysroot');
    const include = join(sysroot, 'usr/include');
    const header = join(include, 'napi/native_api.h');
    if (!file(header)) throw new Error('Missing HarmonyOS Node-API header in OHOS_NDK_HOME: ' + header);
    execute(sdk.cxx, ['--target=aarch64-linux-ohos', '--sysroot=' + sysroot, '-std=c++17', '-fsyntax-only', '-x', 'c++', '-'],
        '#include <napi/native_api.h>\n');
    const runtime = join(sysroot, 'usr/lib/aarch64-linux-ohos/libace_napi.z.so');
    if (!file(runtime)) throw new Error('Missing HarmonyOS arm64-v8a runtime in OHOS_NDK_HOME: ' + runtime);
    const inputs = [sdk.toolchain, ...targetHeaders(include), runtime];
    const manifest = join(sdk.root, 'oh-uni-package.json');
    if (file(manifest)) inputs.push(manifest);
    return {
        ...sdk, inputs, ninjaVersion: execute(sdk.ninja, ['--version']).trim(),
        readelfVersion: execute(sdk.readelf, ['--version']).split('\n')[0],
    };
}

// Check the Rust target and the native SDK independently, so doctor can report both failures.
export function inspect(options, output, settings) {
    const target = output === 'harmonyos-native';
    if (!target && output !== 'harmonyos-node') throw new Error('Unknown HarmonyOS compiler output.');
    const checks = [];
    let tools;
    try {
        tools = target ? targetTools(settings) : hostTools(settings);
        tools.cmakeVersion = execute(tools.cmake, ['--version']).split('\n')[0];
        const [, major, minor] = tools.cmakeVersion.match(/^cmake version (\d+)\.(\d+)/) ?? [];
        if (!(Number(major) > 3 || (major === '3' && Number(minor) >= 18))) throw new Error('Expected CMake 3.18 or later.');
        tools.compiler = execute(tools.cxx, ['--version']);
        checks.push({ ok: (target ? 'HarmonyOS arm64-v8a Node-API' : 'Host Node-API 7') + ', ' + tools.cmakeVersion });
    } catch (error) {
        checks.push({ fail: error.message });
    }
    if (Object.values(options.modules).some(module => module.rust)) {
        try {
            const rust = rustTools(settings, target);
            if (tools) Object.assign(tools, rust);
            checks.push({ ok: (target ? 'Rust ' + triple : 'Host Rust') + ', ' + rust.rust.split('\n')[0] });
        } catch (error) {
            checks.push({ fail: error.message });
        }
    }
    return { checks, tools };
}
