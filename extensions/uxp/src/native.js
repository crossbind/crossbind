import { execFileSync } from 'node:child_process';
import { hash } from 'node:crypto';
import fs from 'node:fs';
import { basename, dirname, join } from 'node:path';
import { nativeHeaders } from './sdk.js';

function run(tool, args, env) {
    return execFileSync(tool, args, { encoding: 'utf8', stdio: 'pipe', timeout: 120000, maxBuffer: 16 << 20, env }).trim();
}

function cpu({ arch = process.arch }) {
    if (process.platform !== 'darwin' || arch !== process.arch || !['arm64', 'x64'].includes(arch)) {
        throw new Error('UXP requires a macOS arm64 or x64 builder matching the selected architecture.');
    }
    return arch === 'arm64' ? 'arm64' : 'x86_64';
}

// A header can be present but belong to an incomplete SDK. Ask the compiler
// after resolving transitive includes, without linking or executing anything.
function includes(options) {
    const headers = nativeHeaders(options);
    if (!options.node) {
        const macros = run('c++', ['-std=c++20', ...headers.flags, '-x', 'c++', '-E', '-dM',
            '-include', 'UxpAddon.h', '-include', 'UxpAddonShared.h', '-']);
        if (!/^#define UXP_ADDON_INIT\b/m.test(macros) || !/^#define UXP_ADDON_TERMINATE\b/m.test(macros)) {
            throw new Error('Expected UXP_ADDON_INIT and UXP_ADDON_TERMINATE in the headers under UXP_HYBRID_SDK.');
        }
    }
    return headers;
}

// Inspect the image without loading user code. The Adobe runtime still has to test the addon ABI.
function inspect(file, arch, node) {
    const kind = node ? 'BUNDLE' : 'DYLIB';
    try {
        if (run('lipo', ['-archs', file]) !== arch
            || !run('otool', ['-hv', file]).split('\n').some(line => line.startsWith('MH_MAGIC_64') && line.split(/\s+/)[4] === kind)
            || !/^\s*(?:platform MACOS|cmd LC_VERSION_MIN_MACOSX)$/m.test(run('vtool', ['-show-build', file]))) {
            throw new Error('Unexpected architecture, file type or platform.');
        }
        const symbols = run('nm', ['-g', file]);
        if (node) {
            if (!/ T _napi_register_module_v1$/m.test(symbols)) throw new Error('Expected Node-API module registration.');
        } else {
            if (!/ T _/m.test(symbols)) throw new Error('The library exports no functions.');
            if (/ _(?:napi_|node_api_)/m.test(symbols)) throw new Error('A Node-API module cannot serve as a UXP addon.');
        }
        if (run('otool', ['-l', file]).includes('cmd LC_CODE_SIGNATURE')) run('codesign', ['--verify', file]);
    } catch (cause) {
        throw new Error(`Expected a macOS ${arch} ${kind} at ${file}. ${cause.message}`, { cause });
    }
}

function toolchain(options, context) {
    const arch = cpu(context);
    if (options.prebuilt) {
        if (options.node) throw new Error('The Node-API build needs C++ source files.');
        const file = join(options.root, options.prebuilt);
        inspect(file, arch, false);
        return { paths: [file] };
    }
    const { paths } = includes(options);
    // The compiler also inherits search paths outside its explicit command line.
    const keys = ['CPATH', 'CPLUS_INCLUDE_PATH', 'LIBRARY_PATH', 'SDKROOT', 'DEVELOPER_DIR'];
    if (!context.machine?.version) keys.push('MACOSX_DEPLOYMENT_TARGET');
    const tools = {
        machine: context.machine, arch, node: options.node ? process.version : undefined,
        environment: hash('sha256', JSON.stringify(keys.map(key => process.env[key]))),
        sdk: run('xcrun', ['--sdk', 'macosx', '--show-sdk-version']),
        cpp: run('c++', ['--version']),
        rust: options.rust ? run('rustc', ['--version', '--verbose']) : undefined,
    };
    const sources = [...options.cpp, ...options.headers, ...(options.rust ? [options.rust] : [])];
    return { tools, paths: [...sources.map(file => join(options.root, file)), ...paths] };
}

export function checkNative(options, context = {}) {
    toolchain(options, context);
    run('/usr/bin/which', ['lipo', 'otool', 'vtool', 'nm', 'codesign']);
}

export function nativeInputs(options, context = {}) {
    const { paths, tools } = toolchain(options, context);
    if (!tools || !context.work) return paths;
    fs.mkdirSync(context.work, { recursive: true });
    const stamp = join(context.work, 'compilers.json');
    fs.rmSync(stamp, { force: true });
    fs.writeFileSync(stamp, JSON.stringify(tools), { flag: 'wx' });
    return [...paths, stamp];
}

function compile(options, context, arch, file) {
    const { root, node, addon, cpp, rust } = options;
    const { flags } = includes(options);
    const env = { ...process.env };
    if (context.machine?.version) env.MACOSX_DEPLOYMENT_TARGET = context.machine.version;
    const sources = cpp.map(path => join(root, path));
    if (rust) {
        const archive = join(dirname(file), 'libproducer.a');
        const target = arch === 'arm64' ? 'aarch64-apple-darwin' : 'x86_64-apple-darwin';
        run('rustc', ['--edition=2024', '--target', target, '--crate-type=staticlib', '-O', '-C', 'panic=abort',
            '--remap-path-prefix', root + '=.', join(root, rust), '-o', archive], env);
        sources.push(archive);
    }
    const link = node ? ['-bundle', '-undefined', 'dynamic_lookup'] : ['-dynamiclib', '-install_name', '@rpath/' + addon];
    run('c++', ['-arch', arch, '-std=c++20', '-fPIC', '-O2', '-ffile-prefix-map=' + root + '=.',
        ...flags, '-I', root, ...sources, '-Wl,-dead_strip', ...link, '-o', file], env);
    run('codesign', ['--force', '--sign', '-', file]);
}

export function buildNative(options, context = {}) {
    const arch = cpu(context);
    const { root, prebuilt, node, output } = options;
    fs.mkdirSync(dirname(output), { recursive: true });
    using scratch = fs.mkdtempDisposableSync(join(dirname(output), 'uxp-'));
    const file = join(scratch.path, basename(output));
    if (prebuilt) {
        if (node) throw new Error('The Node-API build needs C++ source files.');
        fs.copyFileSync(join(root, prebuilt), file);
    } else compile(options, context, arch, file);
    inspect(file, arch, node);
    fs.renameSync(file, output);
}
