import { copySource, make } from '../src/kit/recipe.js';
import { publicPlatform } from '../src/config/platforms.js';
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import { afterEach, beforeEach, describe, expect, test, vi } from 'vitest';

const { run, state } = vi.hoisted(() => ({ run: vi.fn(), state: { config: {} } }));

vi.mock('../src/actions/run.js', () => ({ default: (_config, ...args) => run(...args) }));
vi.mock('../src/actions/getCmakeParameters.js', () => ({ default: () => [] }));
vi.mock('../src/actions/getData.js', () => ({ default: () => [] }));
vi.mock('../src/utils/logger.js', () => ({
    default: { info() {}, error() {}, startStep() {}, doneStep() {}, cachedStep() {} },
}));


const { default: createLib } = await import('../src/actions/createLib.js');

const target = {
    platform: 'linux', arch: 'x64', runtime: 'mt', buildType: 'release', path: 'linux-x64-mt-release',
};
const JOBS = expect.stringMatching(/^-j\d+$/);

describe('createLib make phases', () => {
    let work;

    const makeCalls = () => run.mock.calls.map(([, params]) => params).filter((params) => params[0] === 'make');

    beforeEach(() => {
        run.mockClear();
        work = fs.mkdtempSync(path.join(os.tmpdir(), 'crossbind-createlib-install-'));
        fs.mkdirSync(`${work}/build/source`, { recursive: true });
        fs.mkdirSync(`${work}/cmake`);
        state.config = {
            paths: { build: `${work}/build`, cmakeDir: `${work}/cmake`, cli: path.resolve(import.meta.dirname, '../src') },
            build: {},
            export: {},
            allDependencyPaths: { [target.path]: {} },
        };
    });

    afterEach(() => {
        fs.rmSync(work, { recursive: true, force: true });
    });

    const recipe = () => ({
        source: `${work}/build/source`, work: `${work}/build/Source-Release/${target.path}`,
        run: (args, options) => run(null, args, options),
    });

    test('configure recipes stage an executable retrying installer for each heavy make phase', () => {
        const context = recipe();
        copySource(context);
        const staged = `${context.work}/crossbind-install.sh`;
        for (const phase of ['all', 'install']) make(context, [phase]);
        expect(makeCalls()).toEqual([
            ['make', JOBS, `INSTALL=${staged}`, 'all'],
            ['make', JOBS, `INSTALL=${staged}`, 'install'],
        ]);
        expect(run.mock.calls.map(([, , options]) => options.isHeavy)).toEqual([true, true]);
        if (process.platform !== 'win32') expect(fs.statSync(staged).mode & 0o111).not.toBe(0);
    });

    // make compares times: a source copied at the time of the copy can look newer than what it generates, and an
    // object left by an earlier build newer than the source it came from.
    test('configure builds start from the extracted tree, its times kept', () => {
        const buildPath = `${work}/build/Source-Release/${target.path}`;
        fs.mkdirSync(buildPath, { recursive: true });
        fs.writeFileSync(`${buildPath}/stale.o`, '');
        fs.writeFileSync(`${work}/build/source/configure.ac`, '');
        const extracted = new Date('2020-01-02T03:04:05Z');
        fs.utimesSync(`${work}/build/source/configure.ac`, extracted, extracted);

        copySource(recipe());

        expect(fs.existsSync(`${buildPath}/stale.o`)).toBe(false);
        expect(fs.statSync(`${buildPath}/configure.ac`).mtime).toEqual(extracted);
    });

    test('cmake builds keep the install rules cmake generated', () => {
        state.config.build = {};

        createLib(state.config, target, 'Source', { buildSource: true });

        expect(makeCalls()).toEqual([['make', JOBS, 'install']]);
    });

    test.each([true, false])('a host rebuild installs even when the old archive has the same timestamp (cmakeBuild=%s)', cmakeBuild => {
        state.config.extensions = [{ name: 'linux', platform: {
            host: publicPlatform(process.platform),
            machines: { x64: { os: 'linux', cpu: 'x64' } },
            toolchain: () => ({ cmakeBuild, buildEnv: { CC: 'cc', CXX: 'c++' } }),
        } }];
        createLib(state.config, target, 'Source', { buildSource: true });
        const install = run.mock.calls.find(([, params]) => params.at(-1) === 'install');
        expect(install[4].params).toEqual(['-e', 'CMAKE_INSTALL_ALWAYS=1']);
    });

    // An upgrade moves the CMake project crossbind ships (node_modules/.pnpm/crossbind@<version>/...), and CMake
    // refuses a cache configured from another directory.
    test('cmake builds start afresh from a cache another source directory made', () => {
        state.config.build = {};
        const buildPath = `${work}/build/Source-Release/${target.path}`;
        fs.mkdirSync(`${buildPath}/CMakeFiles`, { recursive: true });
        fs.writeFileSync(`${buildPath}/CMakeCache.txt`, 'CMAKE_HOME_DIRECTORY:INTERNAL=/old/crossbind/src/assets/cmake\n');
        const cacheAtConfigure = [];
        run.mockImplementation((program, params) => {
            if (params[0] === 'cmake' && params[1] === `${work}/cmake`) cacheAtConfigure.push(fs.existsSync(`${buildPath}/CMakeCache.txt`));
        });

        createLib(state.config, target, 'Source', { buildSource: true });
        run.mockReset();

        expect(cacheAtConfigure).toEqual([false]);
    });
});
