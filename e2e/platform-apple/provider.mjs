import { execFileSync } from 'node:child_process';
import { existsSync, lstatSync, rmSync, writeFileSync } from 'node:fs';
import { basename, join, resolve } from 'node:path';
import { buildApps } from './app.mjs';
import { run, rustTarget, rustToolchain, rustVendor, sdkTarget } from './probe.mjs';

const platforms = {
    watchos: { device: 'watchos', simulator: 'watchsimulator' },
    tvos: { device: 'appletvos', simulator: 'appletvsimulator' },
    visionos: { device: 'xros', simulator: 'xrsimulator' },
};

function toolchain({ machine: { sdk } }) {
    if (process.platform !== 'darwin') throw new Error('SwiftUI requires a macOS host with Xcode.');
    const read = (...args) => {
        try {
            return run('--sdk', sdk, ...args);
        } catch (cause) {
            throw new Error(`Cannot run xcrun --sdk ${sdk} ${args.join(' ')}. Select Xcode with DEVELOPER_DIR and install its ${sdk} SDK.`, { cause });
        }
    };
    const path = read('--show-sdk-path');
    const frameworks = sdk.startsWith('xr') ? ['SwiftUI', 'WebKit'] : ['SwiftUI'];
    for (const name of frameworks) {
        if (!existsSync(join(path, 'System/Library/Frameworks', name + '.framework'))) {
            throw new Error(`Missing ${name}.framework in the ${sdk} SDK. Check DEVELOPER_DIR and the installed Xcode platforms.`);
        }
    }
    const { triple } = sdkTarget(sdk, 'arm64', undefined, read('--show-sdk-version'));
    const flags = ['-target', triple, '-isysroot', path];
    return {
        triple, buildEnv: { CC: read('--find', 'clang'), CXX: read('--find', 'clang++') },
        compileFlags: flags, linkFlags: flags,
    };
}

const nightlyFix = `Install Rust ${rustToolchain} with rust-src using rustup.`;
const tools = [
    [['xcodebuild', '-version'], 'Select the full Xcode installation with DEVELOPER_DIR.'],
    [['xcodegen', '--version'], 'Install XcodeGen and put xcodegen on PATH.'],
    [['rustup', 'run', rustToolchain, 'rustc', '-vV'], nightlyFix],
    [['rustup', 'run', rustToolchain, 'cargo', '-V'], `Install Cargo for Rust ${rustToolchain} using rustup.`],
];

function version(read, [args, fix]) {
    try {
        const output = read(args).trim();
        if (!output) throw new Error('No version reported.');
        return output;
    } catch (cause) {
        throw new Error(`Cannot run ${args.join(' ')}. ${fix}`, { cause });
    }
}

// Check the configured build SDKs independently. A simulator SDK is sufficient
// to build its unsigned product, even on a Mac without the corresponding runtime.
function doctor({ config }) {
    const selected = Object.entries(platforms).filter(([name]) => !config.platforms || config.platforms.includes(name))
        .flatMap(([, machines]) => Object.entries(machines).filter(([arch]) => !config.arch || config.arch.includes(arch)));
    if (!selected.length) return [];
    if (process.platform !== 'darwin') return [{ fail: 'SwiftUI requires a macOS host with Xcode.' }];
    const lines = [];
    const read = ([file, ...args]) => execFileSync(file, args, { encoding: 'utf8', stdio: 'pipe', timeout: 10000 });
    function check(inspect) {
        try {
            lines.push({ ok: inspect() });
        } catch (error) {
            lines.push({ fail: error.message });
        }
    }
    for (const tool of tools) check(() => tool[0][0] + ' ' + version(read, tool).split('\n')[0]);
    const programs = ['swiftc', 'libtool', 'nm', 'lipo', 'otool'];
    if (selected.some(([, sdk]) => !sdk.startsWith('xr'))) programs.push('llvm-objdump');
    check(() => {
        for (const program of programs) {
            try {
                read(['xcrun', '--find', program]);
            } catch (cause) {
                throw new Error(`xcrun cannot find ${program}. Check DEVELOPER_DIR and the selected Xcode toolchain.`, { cause });
            }
        }
        return 'Xcode tools found: ' + programs.join(', ');
    });
    check(() => {
        const rustc = name => version(read, [['rustup', 'run', rustToolchain, 'rustc', '--print', name], nightlyFix]);
        rustVendor(rustc('sysroot'));
        const targets = rustc('target-list').split('\n');
        for (const [, sdk] of selected) {
            const target = rustTarget({ sdk, arch: 'arm64' });
            if (!targets.includes(target)) throw new Error(`Rust ${rustToolchain} lacks ${target}. Update the nightly toolchain.`);
        }
        return `Rust ${rustToolchain} supports the selected targets and has rust-src for offline builds.`;
    });
    for (const [arch, sdk] of selected) check(() => `${sdk} SDK (${arch}) ${toolchain({ machine: { sdk } }).triple}`);
    return lines;
}

function runsOn({ platform, arch, buildType, threading, machine }) {
    const sdk = platforms[platform]?.[arch];
    return typeof sdk === 'string' && machine?.sdk === sdk && machine.cpu === 'aarch64'
        && machine.os === platform && machine.vendor === 'apple' && buildType === 'release' && threading === 'st';
}

// The host builds an unsigned app and the two-language library it links. The
// bridge has a fixed C ABI, while the caller chooses the two implementations.
export default function swiftUI(root, { cpp, rust, headers = [] }) {
    const sources = { cpp: resolve(root, cpp), rust: resolve(root, rust) };
    const native = [sources.cpp, ...headers.map(file => resolve(root, file))];
    const extensions = Object.entries(platforms).map(([name, sdks]) => ({
        name, root, contract: 13,
        platform: {
            host: 'macos', threading: ['st'], toolchain,
            machines: Object.fromEntries(Object.entries(sdks).map(([arch, sdk]) => [
                arch, { cpu: 'aarch64', os: name, vendor: 'apple', sdk, ...(arch === 'simulator' ? { variant: arch } : {}) },
            ])),
        },
    }));
    const swiftui = {
        runsOn,
        product: { facts: () => ({ isSigned: false }) },
        forms: Object.fromEntries(Object.keys(platforms).map(name => [name, ['unsigned-apple-app', 'apple-archive']])),
        inputs(context) {
            const { machine, platform, work, run: execute } = context;
            for (const file of [...native, join(sources.rust, 'Cargo.toml'), join(sources.rust, 'Cargo.lock')]) {
                if (!lstatSync(file, { throwIfNoEntry: false })?.isFile()) throw new Error('Missing SwiftUI input ' + file);
            }
            // Product builds supply their own compilers. Include their actual
            // versions in the cache key before allowing a previous bundle.
            const stamp = join(work, 'tools.json');
            const versions = [machine, toolchain(context), rustToolchain,
                ...tools.map(tool => version(args => execute(args, { isRead: true }), tool))];
            rmSync(stamp, { force: true });
            writeFileSync(stamp, JSON.stringify(versions), { flag: 'wx' });
            const bridge = platform === 'visionos' ? ['VisionProbe.swift', 'web']
                : ['Probe.swift', 'Engine.swift', 'engine.c', 'quickjs.mjs', '../platform-quickjs/source.mjs'];
            return [stamp, ...native, sources.rust, ...['provider.mjs', 'app.mjs', 'probe.mjs', 'probe.h',
                'project.yml', 'SimulatorReport.swift', ...bridge].map(file => resolve(import.meta.dirname, file))];
        },
        build({ work, machine, platform, arch }) {
            const [app] = buildApps([machine.sdk], undefined, { work, ...sources });
            const product = (file, form) => ({ name: [platform, arch, basename(file)].join('/'), arch, form });
            return {
                [app.bundle]: product(app.bundle, 'unsigned-apple-app'),
                [app.archive]: product(app.archive, 'apple-archive'),
            };
        },
    };
    return [...extensions, { name: 'swiftui', root, contract: 13, doctor, outputs: { swiftui } }];
}
