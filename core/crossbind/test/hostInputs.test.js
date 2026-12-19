import fs from 'node:fs';
import os from 'node:os';
import upath from 'upath';
import { afterEach, beforeEach, describe, expect, test, vi } from 'vitest';

const { state, getData, appRustCrates } = vi.hoisted(() => ({
    state: { config: {}, targets: [] }, getData: vi.fn(), appRustCrates: vi.fn(),
}));

vi.mock('../src/actions/getDependLibs.js', () => ({ default: () => ['/deps/libproj.a'] }));
vi.mock('../../../extensions/rust/src/appRustCrates.js', () => ({ default: appRustCrates }));
vi.mock('../src/actions/getData.js', () => ({ default: getData }));
const { linkInputs } = await import('../src/build/hostLink.js');
const { filesUnder } = await import('../../../extensions/app/src/utils/hostInputs.js');
const { embindAbiAdapter } = await import('../src/utils/embindAbi.js');

describe('the native host link', () => {
    const target = { platform: 'darwin', arch: 'arm64', runtime: 'mt', buildType: 'release', path: 'darwin-arm64-mt-release' };
    let work;
    beforeEach(() => {
        work = upath.normalize(fs.mkdtempSync(upath.join(os.tmpdir(), 'crossbind-host-link-')));
        state.config = {
            export: {},
            general: { name: 'demo' },
            paths: { build: work, output: `${work}/out` },
            dependencyParameters: { getCmakeDepends: () => [] },
        };
        state.targets = [target];
        getData.mockReset();
        getData.mockReturnValue([]);
        appRustCrates.mockReset();
        appRustCrates.mockReturnValue([]);
    });
    afterEach(() => fs.rmSync(work, { recursive: true, force: true }));

    test('links Rust packages through the JSI adapter with their keep symbols pinned', () => {
        state.config.dependencyParameters = {
            getCmakeDepends: () => [{ export: { type: 'rust', options: { crate: 'crate' }, libName: ['demo_rs'] }, paths: { project: work } }],
        };

        const { linkArgs, extraSources } = linkInputs(state.config, target, { isMachO: true });
        expect(extraSources).toContain(embindAbiAdapter('native'));
        expect(linkArgs).toContain('-Wl,-u,_crossbind_keep_demo_rs');
    });

    test('links a Linux host with whole-archive groups and unprefixed keep symbols', () => {
        const linux = {
            ...target, platform: 'linux', arch: 'x64', path: 'linux-x64-mt-release', addonName: 'demo.linux-x64.node',
        };
        state.targets = [linux];
        state.config.dependencyParameters = {
            getCmakeDepends: () => [{ export: { type: 'rust', options: { crate: 'crate' }, libName: ['demo_rs'] }, paths: { project: work } }],
        };

        const { linkArgs } = linkInputs(state.config, linux, { isMachO: false });
        expect(linkArgs).toContain('-Wl,--whole-archive');
        expect(linkArgs).toContain('-Wl,-u,crossbind_keep_demo_rs');
        expect(linkArgs.some((arg) => arg.includes('force_load'))).toBe(false);
    });

    test('links the app\'s Rust ahead of the packages, so their kept members find its std already there', () => {
        const linux = {
            ...target, platform: 'linux', arch: 'x64', path: 'linux-x64-mt-release', addonName: 'demo.linux-x64.node',
        };
        state.targets = [linux];
        state.config.dependencyParameters = {
            getCmakeDepends: () => [{ export: { type: 'rust', options: { crate: 'crate' }, libName: ['demo_rs'] }, paths: { project: work } }],
        };
        appRustCrates.mockReturnValue([`${work}/libcrossbind_app_super.a`]);

        const { linkArgs } = linkInputs(state.config, linux, { isMachO: false });
        expect(linkArgs.indexOf(`${work}/libcrossbind_app_super.a`)).toBeLessThan(linkArgs.indexOf('/deps/libproj.a'));
        expect(linkArgs).not.toContain('-Wl,--allow-multiple-definition');
    });

    test('links the system libraries Rust std needs after everything else', () => {
        const linux = {
            ...target, platform: 'linux', arch: 'x64', path: 'linux-x64-mt-release', addonName: 'demo.linux-x64.node',
        };
        state.targets = [linux];
        state.config.dependencyParameters = {
            getCmakeDepends: () => [{ export: { type: 'rust', options: { crate: 'crate' }, libName: ['demo_rs'] }, paths: { project: work } }],
        };
        getData.mockImplementation((_config, kind) => (kind === 'linkFlags' ? ['-lxml2'] : []));

        const { linkArgs } = linkInputs(state.config, linux, { isMachO: false });
        expect(linkArgs.slice(-7)).toEqual(['-lxml2', '-lgcc_s', '-lutil', '-lrt', '-lpthread', '-lm', '-ldl']);
    });

    test('links no Rust std libraries into a host that carries no Rust', () => {
        const linux = {
            ...target, platform: 'linux', arch: 'x64', path: 'linux-x64-mt-release', addonName: 'demo.linux-x64.node',
        };
        state.targets = [linux];

        const { linkArgs } = linkInputs(state.config, linux, { isMachO: false });
        expect(linkArgs).not.toContain('-lgcc_s');
    });

    test('links the system libraries the dependencies declare for hosts', () => {
        getData.mockImplementation((_config, kind) => (kind === 'linkFlags' ? ['-lxml2'] : []));

        const { linkArgs } = linkInputs(state.config, target, { isMachO: true });
        expect(linkArgs.at(-1)).toBe('-lxml2');
    });
});

describe('the files a build reads under a folder', () => {
    test("are its files, without a build's output, a package's own packages, a repository's history or a link that leads nowhere", () => {
        const dir = upath.normalize(fs.mkdtempSync(upath.join(os.tmpdir(), 'crossbind-files-under-')));
        ['native/clipboard.cpp', '.crossbind/build/app.fingerprint', 'node_modules/dep/dep.cpp', '.git/HEAD'].forEach((file) => {
            fs.mkdirSync(upath.dirname(upath.join(dir, file)), { recursive: true });
            fs.writeFileSync(upath.join(dir, file), '');
        });
        fs.symlinkSync(upath.join(dir, 'missing.cpp'), upath.join(dir, 'native', 'gone.cpp'));
        expect(filesUnder([dir, upath.join(dir, 'none')]).map(file => upath.normalize(file))).toEqual([upath.join(dir, 'native', 'clipboard.cpp')]);
        fs.rmSync(dir, { recursive: true, force: true });
    });

    test('are found without opening the folders left out, whose links may lead back to the folder itself', () => {
        const dir = upath.normalize(fs.mkdtempSync(upath.join(os.tmpdir(), 'crossbind-files-under-')));
        const locked = upath.join(dir, 'node_modules', 'locked');
        fs.mkdirSync(upath.join(dir, 'native'));
        fs.writeFileSync(upath.join(dir, 'native', 'clipboard.cpp'), '');
        fs.mkdirSync(locked, { recursive: true });
        // A folder nobody may read stands in for a link cycle: a walk that opens it fails at once instead of never ending.
        fs.chmodSync(locked, 0o000);
        try {
            expect(filesUnder([dir]).map((file) => upath.normalize(file))).toEqual([upath.join(dir, 'native', 'clipboard.cpp')]);
        } finally {
            fs.chmodSync(locked, 0o700);
            fs.rmSync(dir, { recursive: true, force: true });
        }
    });
});
