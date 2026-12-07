import fs from 'node:fs';
import os from 'node:os';
import upath from 'upath';
import {
    afterEach, beforeEach, describe, expect, test, vi,
} from 'vitest';
import { COMPANIONS, assertCompanion } from '../src/utils/companions.js';
import { loadAppHost, loadedAppHost } from '../src/utils/appProject.js';

const REPO = upath.join(import.meta.dirname, '..', '..', '..');
const readManifest = (dir) => JSON.parse(fs.readFileSync(upath.join(REPO, dir, 'package.json'), 'utf8'));

let dir;
beforeEach(() => {
    dir = upath.normalize(fs.mkdtempSync(upath.join(os.tmpdir(), 'crossbind-companions-')));
});
afterEach(() => fs.rmSync(dir, { recursive: true, force: true }));

const companion = (manifest) => {
    fs.writeFileSync(upath.join(dir, 'package.json'), JSON.stringify({ name: '@crossbind/core-embind-jsi', ...manifest }));
    return dir;
};
const crossbindOf = (version, floor = '^2.0.0-beta.79') => ({ version, crossbind: { companions: { '@crossbind/core-embind-jsi': floor } } });

// crossbind compiles its own C++ against a companion's headers and a companion imports crossbind's modules, while a
// train publishes only the packages that changed: each side names the other's oldest release it goes with.
describe("a companion of crossbind's own", () => {
    test('goes with a crossbind whose ranges and its own hold each other, a later minor beta included', () => {
        const root = companion({ version: '2.0.0-beta.79', peerDependencies: { crossbind: '^2.0.0-beta.79' } });

        expect(() => assertCompanion(root, crossbindOf('2.0.0-beta.86'))).not.toThrow();
        expect(() => assertCompanion(root, crossbindOf('2.1.0-beta.1'))).not.toThrow();
    });

    test('of the same workspace as crossbind is not compared', () => {
        const root = companion({ version: '2.0.0-beta.79', peerDependencies: { crossbind: 'workspace:^' } });

        expect(() => assertCompanion(root, crossbindOf('2.0.0-beta.86', 'workspace:^'))).not.toThrow();
    });

    test('newer than the crossbind it needs stops the build, naming both and the update', () => {
        const root = companion({ version: '2.0.0-beta.90', peerDependencies: { crossbind: '^2.0.0-beta.90' } });

        expect(() => assertCompanion(root, crossbindOf('2.0.0-beta.86'))).toThrow(
            `crossbind: @crossbind/core-embind-jsi 2.0.0-beta.90 at ${root} needs crossbind ^2.0.0-beta.90, and this is crossbind 2.0.0-beta.86: update crossbind.`,
        );
    });

    test('older than crossbind needs stops the build, naming both and the update', () => {
        const root = companion({ version: '2.0.0-beta.79', peerDependencies: { crossbind: '^2.0.0-beta.79' } });

        expect(() => assertCompanion(root, crossbindOf('2.0.0-beta.90', '^2.0.0-beta.90'))).toThrow(
            `crossbind: crossbind 2.0.0-beta.90 needs @crossbind/core-embind-jsi ^2.0.0-beta.90, and ${root} holds 2.0.0-beta.79: update @crossbind/core-embind-jsi.`,
        );
    });

    test('that names no crossbind is of a release before the check, and stops', () => {
        const root = companion({ version: '2.0.0-beta.79' });

        expect(() => assertCompanion(root, crossbindOf('2.0.0-beta.86'))).toThrow(
            `crossbind: @crossbind/core-embind-jsi 2.0.0-beta.79 at ${root} names no crossbind it goes with: update @crossbind/core-embind-jsi.`,
        );
    });

    test('that crossbind names no range of stops, rather than passing unchecked', () => {
        const root = companion({ version: '2.0.0-beta.79', peerDependencies: { crossbind: '^2.0.0-beta.79' } });

        expect(() => assertCompanion(root, { version: '2.0.0-beta.86' })).toThrow(
            'crossbind: crossbind 2.0.0-beta.86 names no range of @crossbind/core-embind-jsi, its companion: reinstall crossbind.',
        );
    });

    test("is each of the four crossbind names, and each names crossbind; crossbind's ranges are their versions'", () => {
        const crossbind = readManifest('core/crossbind');
        const dirs = {
            '@crossbind/core-embind-jsi': 'core/embind-jsi',
            '@crossbind/core-embind-napi': 'core/embind-napi',
            '@crossbind/extension-app': 'extensions/app',
            '@crossbind/extension-react-native': 'extensions/react-native',
        };

        expect(Object.keys(crossbind.crossbind.companions).sort()).toEqual(Object.keys(dirs));
        expect(COMPANIONS).toEqual(Object.keys(dirs));
        Object.entries(dirs).forEach(([name, at]) => {
            const manifest = readManifest(at);
            expect(manifest.name).toBe(name);
            expect(manifest.peerDependencies?.crossbind ?? manifest.dependencies?.crossbind).toBe('workspace:^');
            expect(crossbind.crossbind.companions[name]).toBe(`^${manifest.version}`);
            expect(() => assertCompanion(upath.join(REPO, at))).not.toThrow();
        });
    });
});

// The app host's role loads as crossbind asks for it, once, from a host of a release that goes with this crossbind.
describe("the app host's role", () => {
    const hostAt = (version) => {
        fs.writeFileSync(upath.join(dir, 'package.json'), JSON.stringify({
            name: '@crossbind/extension-app', version, peerDependencies: { crossbind: `^${version}` },
        }));
        return { name: 'app', root: dir, host: vi.fn(async () => ({ commands: () => {} })) };
    };

    test('stops at a host of a release that does not go with this crossbind, before its role loads', async () => {
        const host = hostAt('2.0.0-beta.1');

        await expect(loadAppHost([host])).rejects.toThrow('holds 2.0.0-beta.1: update @crossbind/extension-app.');
        expect(host.host).not.toHaveBeenCalled();
        expect(loadedAppHost([host])).toBe(null);
    });

    test('loads once from a host that goes with this crossbind, and is there for what reads it without waiting', async () => {
        const host = hostAt(readManifest('extensions/app').version);

        const role = await loadAppHost([{ name: 'other', root: REPO }, host]);
        expect(await loadAppHost([host])).toBe(role);
        expect(host.host).toHaveBeenCalledTimes(1);
        expect(loadedAppHost([host])).toBe(role);
    });

    test('is none where the project lists no host', async () => {
        expect(await loadAppHost([{ name: 'other', root: REPO }])).toBe(null);
        expect(await loadAppHost(undefined)).toBe(null);
        expect(loadedAppHost([])).toBe(null);
    });
});
