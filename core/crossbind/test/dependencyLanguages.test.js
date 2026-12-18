import fs from 'node:fs';
import { afterEach, beforeEach, expect, test, vi } from 'vitest';
import cpp from '../../../extensions/cpp/index.js';
import rust from '../../../extensions/rust/index.js';
import rustServices from '../../../extensions/rust/src/services.js';
import cppServices from '../../../extensions/cpp/src/services.js';
import buildDependencies from '../src/actions/buildDependencies.js';
import { prepare } from '../src/config/commands.js';
import { useConfig } from '../src/config/project.js';
import loadConfig from '../src/config/loadConfig.js';
import { makeRoot, writeFiles } from './libraryTree.js';

let root;
let lib;
const targetParams = { platform: ['linux'], output: ['executable'], arch: ['arm64'], runtime: ['mt'], buildType: ['release'] };
const target = 'linux-arm64-mt-release';

beforeEach(() => {
    root = makeRoot();
    lib = root + '/node_modules/paper';
    vi.stubEnv('CROSSBIND_RUNNER', 'docker');
    writeFiles(root, {
        'package.json': { name: 'reader', type: 'module', dependencies: { paper: '1.0.0' } },
        'src/native/appmodule.i': '%module appmodule',
        'node_modules/paper/package.json': { name: 'paper', type: 'module', version: '1.0.0', keywords: ['crossbind-extension'] },
        'node_modules/paper/index.js': "export default () => ({ name: 'paper', root: import.meta.dirname, contract: 13, library: {} });",
        'node_modules/paper/src/native/libmodule.i': '%module libmodule',
    });
});
afterEach(() => {
    vi.unstubAllEnvs();
    fs.rmSync(root, { recursive: true, force: true });
});

async function consumer(language, overrides = { paper: { prebuilt: false } }, platform = 'linux') {
    const paper = {
        contract: 13, name: 'paper', root: lib,
        library: { libName: 'paper' }, extensions: [language],
    };
    const source = { platforms: [platform], output: platform === 'linux' ? 'executable' : 'browser', extensions: [cpp({ moduleDir: 'src/native' }), paper], overrides };
    const config = await loadConfig(root, undefined, { source, platform });
    useConfig(config);
    return config;
}

test('a source dependency ships its own SWIG module and leaves the app connected', async () => {
    const config = await consumer(cpp());
    const prebuilt = config.paths.cache + '/deps/paper/dist/prebuilt/' + target;
    await buildDependencies(config, { targetParams });
    expect(fs.readdirSync(prebuilt + '/swig')).toEqual(['libmodule.i']);
    expect(cppServices().config).toBe(config);

    fs.renameSync(lib + '/src/native/libmodule.i', lib + '/src/native/renamed.i');
    await buildDependencies(config, { targetParams });
    expect(fs.readdirSync(prebuilt + '/swig')).toEqual(['renamed.i']);
});

// Leave both buildDependencies and buildLib real. Stand in only for the external compilers.
vi.mock('../src/actions/run.js', () => ({
    cxxPreprocessorFor: vi.fn(),
    default: (config, program, args, prefix, buildTarget) => {
        writeFiles(config.paths.build, { [`Source-Release/prebuilt/${buildTarget.path}/lib/libpaper.a`]: '' });
    },
}));

test.each(['override', 'flag'])('a Rust crate rebuilt by %s goes straight to the consumer cache', async mode => {
    const language = rust({ crate: '.' });
    const compile = vi.fn((_, dir) => {
        const pkg = rustServices().config;
        expect(rustServices().cache).not.toBe(appCache);
        expect(pkg.paths.project).toBe(lib);
        expect(pkg.export.options.crate).toBe('.');
        writeFiles(dir, { 'lib/libpaper.a': '' });
        return true;
    });
    language.language = { ...language.language, prepare: async () => {}, buildPackage: compile, linkMode: () => 'keep' };
    const config = await consumer(language, mode === 'flag' ? {} : undefined);
    const appCache = rustServices().cache;
    const rebuildDeps = mode === 'flag' ? 'paper' : undefined;
    if (mode === 'flag') {
        await expect(prepare(config, { rebuildDeps: 'elsewhere' }, { building: true })).rejects.toThrow(/paper is missing/);
    }
    await prepare(config, { rebuildDeps }, { building: true });
    await buildDependencies(config, { targetParams, rebuildOption: rebuildDeps });
    expect(compile).toHaveBeenCalledTimes(1);
    expect(fs.existsSync(config.paths.cache + '/deps/paper/dist/prebuilt/' + target + '/lib/libpaper.a')).toBe(true);
    expect(fs.existsSync(lib + '/dist')).toBe(false);
    expect(rustServices().config).toBe(config);
    expect(rustServices().cache).toBe(appCache);
});

test('a failed build restores the project for subsequent language calls', async () => {
    const language = rust({ crate: '.' });
    language.language = {
        ...language.language,
        prepare: async () => {},
        buildPackage() {
            expect(rustServices().config.paths.project).toBe(lib);
            throw new Error('crate failed');
        },
    };
    const config = await consumer(language);
    await expect(buildDependencies(config, { targetParams })).rejects.toThrow('crate failed');
    expect(rustServices().config).toBe(config);
});

test('rebuilding a language package also prepares the web bridge headers in the cache', async () => {
    const language = rust({ crate: '.' });
    const compile = vi.fn((_, dir) => {
        writeFiles(dir, { 'lib/libpaper.a': '' });
        return true;
    });
    language.language = { ...language.language, prepare: async () => {}, buildPackage: compile };
    const config = await consumer(language, undefined, 'wasm');
    await buildDependencies(config, {
        targetParams: { platform: ['wasm'], output: ['browser'], arch: ['wasm32'], runtime: ['mt'], buildType: ['release'] },
    });
    expect(compile.mock.calls.map(([t]) => t.path).sort()).toEqual(['wasm-wasm32-mt-release', 'wasm-wasm32-st-release']);
    for (const [, dir] of compile.mock.calls) expect(dir.startsWith(config.paths.cache + '/deps/paper/')).toBe(true);
});
