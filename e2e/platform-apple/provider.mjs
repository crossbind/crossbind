import { lstatSync, rmSync, writeFileSync } from 'node:fs';
import { basename, join, resolve } from 'node:path';
import { buildApps } from './app.mjs';
import { run, sdkTarget } from './probe.mjs';

const platforms = {
    watchos: { device: 'watchos', simulator: 'watchsimulator' },
    tvos: { device: 'appletvos', simulator: 'appletvsimulator' },
    visionos: { device: 'xros', simulator: 'xrsimulator' },
};

function toolchain({ machine: { sdk } }) {
    if (process.platform !== 'darwin') throw new Error('SwiftUI requires a macOS host with Xcode.');
    const { triple } = sdkTarget(sdk, 'arm64');
    const read = (...args) => run('--sdk', sdk, ...args);
    const flags = ['-target', triple, '-isysroot', read('--show-sdk-path')];
    return {
        triple, buildEnv: { CC: read('--find', 'clang'), CXX: read('--find', 'clang++') },
        compileFlags: flags, linkFlags: flags,
    };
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
            const version = (...args) => execute(args, { isRead: true }).trim();
            const stamp = join(work, 'tools.json');
            const tools = [machine, toolchain(context), version('xcodebuild', '-version'), version('xcodegen', '--version'),
                version('rustup', 'run', 'nightly', 'rustc', '-vV'), version('rustup', 'run', 'nightly', 'cargo', '-V')];
            rmSync(stamp, { force: true });
            writeFileSync(stamp, JSON.stringify(tools), { flag: 'wx' });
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
    return [...extensions, { name: 'swiftui', root, contract: 13, outputs: { swiftui } }];
}
