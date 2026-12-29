import fs from 'node:fs';
import { afterEach, beforeEach, describe, expect, test, vi } from 'vitest';
import { makeRoot, writeFiles } from './libraryTree.js';
import loadConfig from '../src/config/loadConfig.js';
import { tools } from '../src/build/link.js';
import execute from '../src/actions/run.js';

vi.mock('../src/actions/run.js', () => ({ cxxPreprocessorFor: vi.fn(), default: vi.fn() }));

const LIVE = '/tmp/crossbind/live';
const WASM = { platform: 'wasm', arch: 'wasm32', runtime: 'st', buildType: 'release', path: 'wasm-wasm32-st-release' };

let root;
let work;
let run;
beforeEach(async () => {
    root = makeRoot();
    work = `${root}/.crossbind/build/outputs/program`;
    vi.stubEnv('CROSSBIND_RUNNER', 'docker');
    writeFiles(root, { 'package.json': { name: 'demo', type: 'module' }, 'crossbind.config.mjs': "export default { platforms: ['wasm'] };" });
    const config = await loadConfig(root, undefined, { platform: 'wasm', isFresh: true });
    ({ run } = tools(config, WASM, work));
});
afterEach(() => {
    vi.unstubAllEnvs();
    vi.clearAllMocks();
    fs.rmSync(root, { recursive: true, force: true });
});

const project = (dir) => {
    writeFiles(dir, { 'CMakeLists.txt': 'project(program)' });
    return dir;
};
const configuredFrom = (source, tree = work) => writeFiles(tree, {
    'CMakeCache.txt': `CMAKE_CACHEFILE_DIR:INTERNAL=${tree.replace(root, LIVE)}\nCMAKE_HOME_DIRECTORY:INTERNAL=${source}\n`,
});
const hasCacheAtStep = (argv, options, tree = work) => {
    let hasCache;
    execute.mockImplementationOnce(() => { hasCache = fs.existsSync(`${tree}/CMakeCache.txt`); });
    run(argv, options);
    return hasCache;
};

// An update moves the CMake project an output's extension ships (node_modules/.pnpm/<name>@<version>/...), and CMake
// refuses a tree configured from another folder.
test("an output's CMake tree starts afresh where its project moved, and stays where it did not", () => {
    const source = project(`${root}/node_modules/.pnpm/outside@2/command`);

    configuredFrom(`${LIVE}/node_modules/.pnpm/outside@1/command`);
    expect(hasCacheAtStep(['cmake', source])).toBe(false);

    configuredFrom(`${LIVE}/node_modules/.pnpm/outside@2/command`);
    expect(hasCacheAtStep(['cmake', source])).toBe(true);
});

test('the tree a step configures is that of the folder it runs in', () => {
    const inner = `${work}/inner`;
    configuredFrom(`${LIVE}/before`, work);
    configuredFrom(`${LIVE}/before`, inner);

    expect(hasCacheAtStep(['cmake', project(`${root}/command`)], { in: inner }, inner)).toBe(false);
    expect(fs.existsSync(`${work}/CMakeCache.txt`)).toBe(true);
});

// An extension can build a project of its own cache, which the container sees only through the step's mount.
test('a project in a mount of the step keeps its tree', () => {
    const sdk = `${root}-sdk`;
    const source = project(`${sdk}/command`);
    try {
        configuredFrom('/sdk/command');
        expect(hasCacheAtStep(['cmake', source], { mounts: [{ host: sdk, container: '/sdk', isReadOnly: true }] })).toBe(true);
        expect(hasCacheAtStep(['cmake', source])).toBe(false);
    } finally {
        fs.rmSync(sdk, { recursive: true, force: true });
    }
});

test('a project named from the folder of the step keeps its tree', () => {
    project(`${work}/../command`);
    project(`${work}/../other`);
    configuredFrom(`${LIVE}/.crossbind/build/outputs/command`);

    expect(hasCacheAtStep(['cmake', '../command'])).toBe(true);
    expect(hasCacheAtStep(['cmake', '../other'])).toBe(false);
});

// `cmake .` configures a tree again from the source its cache names.
test('no other step touches a tree', () => {
    configuredFrom(`${LIVE}/before`);

    for (const argv of [['cmake', '.'], ['cmake', '--build', '.'], ['cmake'], ['make', project(`${root}/command`)]]) {
        expect(hasCacheAtStep(argv)).toBe(true);
    }
});

// An output names the files its CMake project reads beside its own, as a build profile, and is then configured once for them.
describe('a configure that names what it reads', () => {
    let source;
    let profile;
    const configures = (args = [], options = {}, step = run) => {
        execute.mockClear();
        step(['cmake', source, ...args], { reads: [profile], ...options });
        return execute.mock.calls.length;
    };
    beforeEach(() => {
        source = project(`${root}/command`);
        profile = `${root}/profile.json`;
        writeFiles(root, { 'profile.json': '{}' });
        execute.mockImplementation(() => { configuredFrom(`${LIVE}/command`); });
    });
    afterEach(() => execute.mockReset());

    test('runs once while they, its arguments and its environment stay', () => {
        expect([configures(), configures()]).toEqual([1, 0]);
        const change = {
            'the profile': () => { writeFiles(root, { 'profile.json': '{"enabled_classes":["Node"]}' }); return []; },
            'its own project': () => { writeFiles(source, { 'part.cmake': 'set(X 1)' }); return []; },
            'an argument': () => [['-DX=1']],
            'the environment': () => [['-DX=1'], { env: { X: '1' } }],
            'another image': () => [['-DX=1'], { env: { X: '1' }, image: 'other' }],
            'a tree that is gone': () => { fs.rmSync(`${work}/CMakeCache.txt`); return [['-DX=1'], { env: { X: '1' }, image: 'other' }]; },
        };
        for (const [name, make] of Object.entries(change)) {
            const step = make();
            expect([name, configures(...step), configures(...step)]).toEqual([name, 1, 0]);
        }
    });

    test('runs again after it failed', () => {
        configures();
        execute.mockImplementationOnce(() => { throw new Error('cmake failed'); });
        expect(() => configures(['-DX=1'])).toThrow('cmake failed');
        expect(configures()).toBe(1);
    });

    test('runs each time where something unseen can change it', async () => {
        const always = (...step) => [configures(...step), configures(...step)];
        expect(always([], { reads: undefined })).toEqual([1, 1]);
        expect(always([], { image: null })).toEqual([1, 1]);
        expect(always([`-DDEPENDS_CMAKE_PATHS=${root}/own-library`])).toEqual([1, 1]);
        vi.stubEnv('CROSSBIND_RUNNER', 'local');
        expect(always()).toEqual([1, 1]);
    });
});
