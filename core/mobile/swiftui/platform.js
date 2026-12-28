import { existsSync } from 'node:fs';
import { join } from 'node:path';
import { run, sdkTarget } from './archive.js';

export const platforms = {
    watchos: { device: 'watchos', simulator: 'watchsimulator' },
    tvos: { device: 'appletvos', simulator: 'appletvsimulator' },
    visionos: { device: 'xros', simulator: 'xrsimulator' },
};

// Doctor uses the same selection for Xcode SDKs and Rust targets.
export function selectedSDKs(platform, config) {
    const choice = typeof config.arch === 'function'
        ? config.arch({ platform, output: 'swiftui', threading: 'st', buildType: 'release' })
        : config.arch;
    const entries = Object.entries(platforms[platform]);
    if (choice == null) return entries;
    const selected = [choice].flat();
    return entries.filter(([arch]) => selected.includes(arch));
}

// Device and simulator both use ARM64. The SDK distinguishes the two ABIs.
export function runsOn({ platform, arch, buildType, threading, machine }) {
    const sdk = platforms[platform]?.[arch];
    return typeof sdk === 'string' && machine?.sdk === sdk && machine.cpu === 'aarch64'
        && machine.os === platform && machine.vendor === 'apple' && buildType === 'release' && threading === 'st';
}

export function toolchain({ machine: { sdk } }) {
    if (process.platform !== 'darwin') throw new Error('SwiftUI requires a macOS host with Xcode.');
    const read = (...args) => {
        try {
            return run('--sdk', sdk, ...args);
        } catch (cause) {
            throw new Error(`Cannot run xcrun --sdk ${sdk} ${args.join(' ')}. Select Xcode with DEVELOPER_DIR and install its ${sdk} SDK.`, { cause });
        }
    };
    const path = read('--show-sdk-path');
    if (!existsSync(join(path, 'System/Library/Frameworks/SwiftUI.framework'))) {
        throw new Error(`Missing SwiftUI.framework in the ${sdk} SDK. Check DEVELOPER_DIR and the installed Xcode platforms.`);
    }
    const { triple } = sdkTarget(sdk, 'arm64', undefined, read('--show-sdk-version'));
    const flags = ['-target', triple, '-isysroot', path];
    return {
        triple, buildEnv: { CC: read('--find', 'clang'), CXX: read('--find', 'clang++') },
        compileFlags: flags, linkFlags: flags,
    };
}

export function applePlatform(name, root) {
    if (!Object.hasOwn(platforms, name)) throw new Error('Unknown SwiftUI platform ' + name);
    const sdks = platforms[name];
    return {
        name, root, contract: 13,
        platform: {
            host: 'macos', threading: ['st'],
            machines: Object.fromEntries(Object.entries(sdks).map(([arch, sdk]) => [
                arch, { cpu: 'aarch64', os: name, vendor: 'apple', sdk, ...(arch === 'simulator' && { variant: arch }) },
            ])),
            toolchain(context) {
                const { arch, machine } = context;
                if (!Object.values(sdks).includes(machine?.sdk) || (arch !== undefined && sdks[arch] !== machine.sdk)) {
                    throw new Error(`Expected a ${name} device or simulator SDK.`);
                }
                return toolchain(context);
            },
        },
        doctor({ config = {}, platforms: selected }) {
            const requested = config.platforms ?? selected;
            if (requested && ![requested].flat().includes(name)) return [];
            const machines = selectedSDKs(name, config);
            if (!machines.length) return [{ fail: `Select device or simulator for ${name}.` }];
            if (process.platform !== 'darwin') return [{ fail: 'SwiftUI requires a macOS host with Xcode.' }];
            // A simulator SDK suffices to build the unsigned product without a simulator runtime.
            return machines.map(([arch, sdk]) => {
                try {
                    return { ok: `${sdk} SDK (${arch}) ${toolchain({ machine: { sdk } }).triple}` };
                } catch (error) {
                    return { fail: error.message };
                }
            });
        },
    };
}
