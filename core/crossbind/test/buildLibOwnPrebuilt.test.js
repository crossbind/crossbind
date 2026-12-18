import {
    test, expect, vi, beforeEach, afterEach,
} from 'vitest';
import fs from 'node:fs';
import os from 'node:os';
import { fileURLToPath } from 'node:url';
import upath from 'upath';
import { connectCppToState } from './connectCpp.js';

const TARGET = {
    path: 'wasm-wasm32-st-release', releasePath: 'wasm-wasm32-st-release', platform: 'wasm', buildType: 'release',
};
const holder = { config: null };
vi.mock('./projectFixture.js', () => ({ default: { get config() { return holder.config; } } }));
vi.mock('../src/actions/createLib.js', () => ({ default: vi.fn() }));
vi.mock('../src/actions/target.js', () => ({ getBuildTargets: () => [TARGET] }));
vi.mock('../src/utils/logger.js', () => ({ default: { info: vi.fn(), cachedStep: vi.fn() } }));

const { default: buildLib } = await import('../src/actions/buildLib.js');
const { ownPrebuilt } = await import('../src/config/library.js');
await connectCppToState();
const cli = upath.resolve(upath.dirname(fileURLToPath(import.meta.url)), '../src');

let work;
beforeEach(() => {
    work = upath.normalize(fs.mkdtempSync(upath.join(os.tmpdir(), 'crossbind-own-prebuilt-')));
});

afterEach(() => {
    fs.rmSync(work, { recursive: true, force: true });
});

test('a library publishes its own archive in its outDir, any other project keeps it in its cache', () => {
    const paths = { output: `${work}/release`, cache: `${work}/.crossbind` };
    expect(ownPrebuilt({ paths, library: {} })).toBe(`${work}/release/prebuilt`);
    expect(ownPrebuilt({ paths })).toBe(`${work}/.crossbind/prebuilt`);
});

test('a build of a project that is no library leaves its outDir to the outputs', () => {
    fs.mkdirSync(`${work}/src/native`, { recursive: true });
    fs.writeFileSync(`${work}/src/native/demo.h`, 'inline int answer() { return 42; }');
    holder.config = {
        general: { name: 'demo' },
        export: { type: 'cmake', libName: ['demo'] },
        paths: {
            base: work, project: work, output: `${work}/release`, cache: `${work}/.crossbind`, build: `${work}/.crossbind/build`, native: [`${work}/src/native`], cli,
        },
        dependencies: [],
    };

    buildLib(holder.config, {});

    expect(fs.existsSync(`${work}/.crossbind/prebuilt/${TARGET.path}`)).toBe(true);
    expect(fs.existsSync(`${work}/.crossbind/prebuilt/CMakeLists.txt`)).toBe(true);
    expect(fs.existsSync(`${work}/release`)).toBe(false);
});
