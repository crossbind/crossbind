import { describe, test, expect } from 'vitest';
import { bridgeTargetOrder, bridgeTargets, nodeBridgeTarget } from '../src/utils/bridgeTargets.js';

describe('bridgeTargetOrder', () => {
    // A package must come out the same on every host, and every host can build a linux target.
    test('reads the headers of a linux target first', () => {
        const targets = [
            { platform: 'darwin', arch: 'arm64' }, { platform: 'linux', arch: 'arm64' }, { platform: 'linux', arch: 'x64' },
            { platform: 'linuxmusl', arch: 'arm64' }, { platform: 'win32', arch: 'arm64' },
        ];

        expect(bridgeTargetOrder(targets).map(({ platform, arch }) => `${platform}-${arch}`))
            .toEqual(['linux-arm64', 'linux-x64', 'linuxmusl-arm64', 'win32-arm64', 'darwin-arm64']);
    });
});

describe('bridgeTargets', () => {
    const target = (platform, arch, runtimeEnv = 'node') => ({ platform, arch, runtimeEnv });
    const darwinArm = target('darwin', 'arm64');
    const linuxArm = target('linux', 'arm64');
    const linuxX64 = target('linux', 'x64');
    const all = [darwinArm, linuxArm, linuxX64, target('wasm', 'wasm32', 'node'), target('linux', 'x64', 'native')];
    const names = (targets) => targets.map(({ platform, arch, runtimeEnv }) => `${platform}-${arch}-${runtimeEnv}`);

    // A macOS host without Docker builds no linux addon, yet reads the bridges a linux build made.
    test('puts the linux targets of the runtime environment first when the build makes only macOS addons', () => {
        expect(names(bridgeTargets([darwinArm], all))).toEqual(['linux-arm64-node', 'linux-x64-node', 'darwin-arm64-node']);
    });

    test('keeps a built target ahead of an unbuilt one of its platform', () => {
        expect(names(bridgeTargets([linuxX64], all))).toEqual(['linux-x64-node', 'linux-arm64-node', 'darwin-arm64-node']);
    });
});

describe('nodeBridgeTarget', () => {
    const target = (platform, arch, buildType) => ({
        platform, arch, runtime: 'mt', buildType, path: `${platform}-${arch}-mt-${buildType}`, releasePath: `${platform}-${arch}-mt-release`,
    });

    // Conan packages are staged for release targets only, as Metro's bridges read the platform's release target.
    test("reads the app's headers for the first target in bridge order, as a release one", () => {
        expect(nodeBridgeTarget([target('darwin', 'arm64', 'debug'), target('linuxmusl', 'x64', 'debug')]))
            .toEqual(expect.objectContaining({ platform: 'linuxmusl', arch: 'x64', buildType: 'release', path: 'linuxmusl-x64-mt-release' }));
    });
});
