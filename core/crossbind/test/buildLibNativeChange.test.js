import {
    describe, test, expect, vi, beforeEach, afterEach,
} from 'vitest';
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import upath from 'upath';
import { writeNativeSourceStamp } from '../src/utils/nativeSourceStamp.js';
import { connectCppToState } from './connectCpp.js';

const TARGET = {
    path: 'wasm-wasm32-st-release', releasePath: 'wasm-wasm32-st-release', platform: 'wasm', buildType: 'release',
};
const holder = { config: null };
vi.mock('./projectFixture.js', () => ({ default: { get config() { return holder.config; } } }));
vi.mock('../src/actions/createLib.js', () => ({ default: vi.fn() }));
vi.mock('../src/actions/target.js', () => ({ getBuildTargets: () => holder.targets }));
vi.mock('../src/utils/logger.js', () => ({ default: { info: vi.fn(), cachedStep: vi.fn() } }));

const { default: createLib } = await import('../src/actions/createLib.js');
const { default: buildLib } = await import('../src/actions/buildLib.js');
await connectCppToState();
const cli = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '../src');

let work;
const lib = () => `${work}/.crossbind/prebuilt/${TARGET.path}/lib/libdemo.a`;
const header = () => `${work}/src/native/demo.h`;
const age = (file, seconds) => {
    const time = new Date(Date.now() - seconds * 1000);
    fs.utimesSync(file, time, time);
};

beforeEach(() => {
    work = upath.normalize(fs.mkdtempSync(upath.join(os.tmpdir(), 'crossbind-buildlib-native-')));
    fs.mkdirSync(path.dirname(lib()), { recursive: true });
    fs.mkdirSync(path.dirname(header()), { recursive: true });
    fs.writeFileSync(lib(), 'archive');
    fs.writeFileSync(header(), 'inline int answer() { return 42; }');
    holder.config = {
        general: { name: 'demo' },
        export: { type: 'cmake', libName: ['demo'] },
        paths: {
            base: work, project: work, output: `${work}/dist`, cache: `${work}/.crossbind`, build: `${work}/build`, native: [`${work}/src/native`], cli,
        },
        dependencies: [],
    };
    holder.targets = [TARGET];
    createLib.mockReset();
});

afterEach(() => {
    fs.rmSync(work, { recursive: true, force: true });
});

describe('buildLib and the project\'s own native sources', () => {
    test('rebuilds the library when a native source changed after it was built', () => {
        age(lib(), 60);

        buildLib(holder.config, {});

        expect(createLib).toHaveBeenCalledWith(holder.config, TARGET, 'Source', expect.objectContaining({ force: true }));
    });

    test('serves the built library while every native source is older', () => {
        age(header(), 60);
        writeNativeSourceStamp(path.dirname(lib()), holder.config.paths.native);

        buildLib(holder.config, {});

        expect(createLib).not.toHaveBeenCalled();
    });

    test('checks the installed wasm compile flags even when native sources are unchanged', () => {
        age(header(), 60);
        writeNativeSourceStamp(upath.dirname(lib()), holder.config.paths.native);
        fs.writeFileSync(upath.join(upath.dirname(lib()), '../crossbind-emccflags.fingerprint'), 'previous flags');
        createLib.mockReturnValue(true);

        buildLib(holder.config, {});

        expect(createLib).toHaveBeenCalledWith(holder.config, TARGET, 'Source', expect.objectContaining({ force: false }));
    });

    test('forces a changed source once per archive, still checking each environment’s compile flags', () => {
        const other = { ...TARGET, path: 'wasm-wasm32-mt-release' };
        holder.targets = [TARGET, other, TARGET].map((target, i) => ({ ...target, runtimeEnv: ['browser', 'edge', 'node'][i] }));
        const otherLib = lib().replace(TARGET.path, other.path);
        fs.mkdirSync(upath.dirname(otherLib), { recursive: true });
        fs.writeFileSync(otherLib, 'other archive');
        createLib.mockReturnValue(true);
        const forced = () => createLib.mock.calls.map(([, target, , options]) => [target.runtimeEnv, options.force]);
        const expected = [['browser', true], ['edge', true], ['node', false]];
        buildLib(holder.config, {});
        expect(forced()).toEqual(expected);

        createLib.mockClear();
        fs.writeFileSync(header(), 'inline int answer() { return 123; }');
        buildLib(holder.config, {});
        expect(forced()).toEqual(expected);
    });

    test('a skipped source does not satisfy the next environment sharing its path', () => {
        holder.targets = [TARGET, { ...TARGET, runtimeEnv: 'node' }];
        createLib.mockReturnValueOnce(false).mockReturnValueOnce(true);
        buildLib(holder.config, {});
        expect(createLib.mock.calls.map(([, , , options]) => options.force)).toEqual([true, true]);
    });

    test('rebuilds once after editing a header outside the native source folder', () => {
        holder.config.declaredOptions = { cpp: [{ isRoot: true, options: { paths: { header: ['include'] } } }] };
        const include = `${work}/include`;
        const point = `${include}/point.h`;
        fs.mkdirSync(include);
        fs.writeFileSync(point, 'struct Point { int x, y; };');
        age(header(), 60);
        age(point, 60);
        buildLib(holder.config, {});
        createLib.mockClear();

        fs.writeFileSync(point, 'struct Point { int id, x, y; };');
        age(point, 30);
        buildLib(holder.config, {});
        expect(createLib).toHaveBeenCalledWith(holder.config, TARGET, 'Source', expect.objectContaining({ force: true }));
        buildLib(holder.config, {});
        expect(createLib).toHaveBeenCalledTimes(1);
    });

    test('rebuilds after removing a native source, and caches the new inventory', () => {
        writeNativeSourceStamp(path.dirname(lib()), holder.config.paths.native);
        fs.unlinkSync(header());

        buildLib(holder.config, {});
        expect(createLib).toHaveBeenCalledWith(holder.config, TARGET, 'Source', expect.objectContaining({ force: true }));
        createLib.mockClear();
        buildLib(holder.config, {});
        expect(createLib).not.toHaveBeenCalled();
    });
});
