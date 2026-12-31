import { spawnSync } from 'node:child_process';
import upath from 'upath';
import fs from 'node:fs';
import { afterEach, beforeEach, expect, test, vi } from 'vitest';
import { makeRoot, writeFiles } from './libraryTree.js';
import { archiveOf, checkLibraries } from '../src/config/library.js';
import loadConfig from '../src/config/loadConfig.js';
import { prepare } from '../src/config/commands.js';
import addExtension from '../src/actions/addExtension.js';
import { prepareRecipe } from '../src/actions/recipe.js';
import attachPackageSources from '../src/config/attachPackageSources.js';
import { dependenciesKey } from '../src/utils/packageSources.js';
import { writeSourceManifest } from '../src/utils/packageSourceStage.js';

let root;
beforeEach(() => { root = makeRoot(); });
afterEach(() => fs.rmSync(root, { recursive: true, force: true }));

function library(dir, fields, extra = '', imports = '') {
    writeFiles(dir, {
        'package.json': { name: 'paper', type: 'module', version: '1.0.0', nativeVersion: '2', keywords: ['crossbind-extension'] },
        'index.js': `${imports}export default options => ({
            name: 'paper', root: import.meta.dirname, contract: 13, options, ${extra}
            library: { ${fields} }
        });`,
    });
}

function consumer(fields, { extra, options = '', config = '' } = {}) {
    library(root + '/node_modules/paper', fields, extra);
    writeFiles(root, {
        'package.json': { name: 'app', type: 'module', dependencies: { paper: '1.0.0' } },
        'crossbind.config.js': `import paper from 'paper'; export default {
            platforms: ['wasm'], output: 'browser', extensions: [paper(${options})], ${config}
        };`,
    });
    return loadConfig(root);
}

test('the library owns its folders, archives and supported platforms', async () => {
    library(root, "nativeDir: ['cpp', 'more'], outDir: 'ready', libName: 'sheet'", "platforms: ['wasm'],");
    writeFiles(root, { 'android/CMakeLists.txt': '', 'cpp/file.cpp': '', 'more/file.cpp': '' });
    const config = await loadConfig(root);
    expect(config.paths.native).toEqual([root + '/cpp', root + '/more']);
    expect(config.paths.output).toBe(root + '/ready');
    expect(config.paths.cmake).toBe(config.paths.cliCMakeListsTxt);
    expect(config.export.libName).toEqual(['sheet']);
    await expect(prepare(config, { platform: ['linux'] })).rejects.toThrow(/paper.*linux/);
});

test('add in a library leaves the shared dependency list in its main module', async () => {
    library(root, '');
    const spawn = vi.fn();
    const config = await loadConfig(root);
    await expect(addExtension('other', { config, platforms: ['wasm'], spawn })).rejects.toThrow(/index.js.*import other.*extensions/);
    expect(spawn).not.toHaveBeenCalled();
    expect(fs.existsSync(root + '/crossbind.config.js')).toBe(false);
});

test.each([
    ["threding: 'mt'", /threding/],
    ["recipe: { argument: [] }", /argument/],
    ["recipe: { build() {} }, nativeDir: 'own'", /nativeDir/],
    ["passEnv: ['*']", /passEnv/],
    ["recipe: { source: 'https://example.org/lib.zip' }", /build/],
])('rejects an invalid library %s', async (fields, message) => {
    await expect(consumer(fields)).rejects.toThrow(message);
});

test('a library cannot switch a single-threaded build to mt', async () => {
    const config = await consumer("threading: 'mt'");
    await expect(prepare(config, {}, { building: true })).rejects.toThrow(/paper.*threads/);
    await expect(prepare(config, { threading: ['mt'] }, { building: true })).rejects.toThrow(/paper.*libpaper.a/);
});

test('a debug link uses a release-only archive until the debug package is installed', async () => {
    const config = await consumer("libName: 'sheet', outDir: 'ready'");
    const [paper] = config.dependencies;
    const target = { platform: 'wasm', arch: 'wasm32', runtime: 'st', buildType: 'debug' };
    const archive = type => 'node_modules/paper/ready/prebuilt/wasm-wasm32-st-' + type + '/lib/libsheet.a';
    writeFiles(root, { [archive('release')]: '' });
    expect(archiveOf(paper, target).libs.sheet).toBe(root + '/' + archive('release'));
    writeFiles(root, { [archive('debug')]: '' });
    expect(archiveOf(paper, target).libs.sheet).toBe(root + '/' + archive('debug'));
});

test('a shared object cannot satisfy a static link', async () => {
    const config = await consumer("libName: 'sheet', outDir: 'ready'");
    const lib = 'node_modules/paper/ready/prebuilt/wasm-wasm32-st-release/lib/';
    writeFiles(root, { [lib + 'libsheet.so']: '' });
    await expect(prepare(config, {}, { building: true })).rejects.toThrow(/paper.*libsheet.a/);
    writeFiles(root, { [lib + 'libsheet.a']: '' });
    await expect(prepare(config, {}, { building: true })).resolves.toHaveLength(1);
});

test('library functions see resolved features, the version and the target', async () => {
    const config = await consumer(`libName: [], prebuilt: false,
        compileFlags: ({ machine, features, version }) => [machine.name, String(features.big), version]`,
    { extra: 'features: { big: false },', options: "{ features: ['big'] }" });
    const [job] = await prepare(config, {}, { building: true });
    expect(config.dependencies[0].forTarget(job.target).compileFlags).toEqual(['wasm-wasm32', 'true', '2']);
});

test('replacing an argument or version rebuilds the library with its own arguments available', async () => {
    const config = await consumer(`recipe: { build() {}, source: 'src', args: ({ version }) => [version] }`, {
        config: `overrides: { paper: { version: '3', args: ({ own }) => [...own, 'more'] } }`,
    });
    const [paper] = config.dependencies;
    expect(paper.rebuild).toBe(true);
    expect(paper.library.recipe.args({ version: paper.library.version })).toEqual(['3', 'more']);
});

test('use-only overrides keep the ready package', async () => {
    const config = await consumer("env: { LIB: 'off' }", { config: "overrides: { paper: { env: ({ own }) => ({ ...own, SIZE: '1' }) } }" });
    const [paper] = config.dependencies;
    const [job] = await prepare(config, {});
    expect(paper.rebuild).toBeFalsy();
    expect(paper.forTarget(job.target).env).toEqual({ LIB: 'off', SIZE: '1' });
});

test('a recipe can build without the sibling binary, and an override keeps its own path base', async () => {
    const config = await consumer(`packages: { wasm: 'paper-wasm' }, recipe: {
        build() {}, source: 'src', sha256() { throw new Error('must not ask'); }, copyToSource: { 'paper.h': 'include/paper.h' }
    }`, { config: `overrides: { paper: { source: 'fork', copyToSource: ({ own }) => ({ ...own, 'app.h': 'app.h' }) } }` });
    const [paper] = config.dependencies;
    expect(paper.library.recipe.source).toBe(root + '/fork');
    expect(paper.library.recipe.copyToSource({})).toEqual({
        [root + '/node_modules/paper/paper.h']: 'include/paper.h', [root + '/app.h']: 'app.h',
    });
    expect(paper.paths.output).toBe(root + '/.crossbind/deps/paper/dist');
    await expect(prepare(config, {}, { building: true })).resolves.toHaveLength(1);
});

test('a nested installation finds the platform package through the library that links it', async () => {
    const child = 'node_modules/paper-wasm/node_modules/ink-wasm';
    writeFiles(root, {
        'package.json': { name: 'book', type: 'module', dependencies: { 'paper-wasm': '*' } },
        'crossbind.config.js': "import paper from 'paper'; export default { output: 'browser', platforms: ['wasm'], extensions: [paper()] };",
        'node_modules/paper-wasm/package.json': { name: 'paper-wasm', dependencies: { 'ink-wasm': '*' } },
        'node_modules/paper/package.json': { name: 'paper', type: 'module', keywords: ['crossbind-extension'] },
        'node_modules/paper/index.js': `import ink from 'ink'; export default () => ({ contract: 13, name: 'paper',
            root: import.meta.dirname, library: {packages: {wasm: 'paper-wasm'}}, extensions: [ink()] });`,
        'node_modules/ink/package.json': { name: 'ink', type: 'module', keywords: ['crossbind-extension'] },
        'node_modules/ink/index.js': `export default () => ({ contract: 13, name: 'ink', root: import.meta.dirname, library: {packages: {wasm: 'ink-wasm'}} });`,
        [child + '/package.json']: { name: 'ink-wasm' },
        'node_modules/paper-wasm/dist/prebuilt/wasm-wasm32-st-release/lib/libpaper.a': '',
    });
    const config = await loadConfig(root);
    const [paper, ink] = config.dependencies;
    expect(paper.allDependencies).toEqual([ink]);
    expect(ink.paths.project).toBe(root + '/' + child);
    await expect(prepare(config, {}, { building: true })).rejects.toThrow(/ink.*libink.a/);
    writeFiles(root, { [child + '/dist/prebuilt/wasm-wasm32-st-release/lib/libink.a']: '' });
    await expect(prepare(config, {}, { building: true })).resolves.toHaveLength(1);
});

test('an explicitly selected CMake project wins over unrelated nested CMake files', async () => {
    const cpp = new URL('../../../extensions/cpp/index.js', import.meta.url).href;
    writeFiles(root, {
        'package.json': { name: 'paper', type: 'module' },
        'crossbind.config.js': `import cpp from '${cpp}'; export default { output: 'node', platforms: ['wasm'],
            extensions: [{ ...cpp({ paths: { cmake: 'code/CMakeLists.txt' }, ext: { source: ['cc'] } }), root: import.meta.dirname }] };`,
        'code/CMakeLists.txt': '', 'android/CMakeLists.txt': '',
    });
    const config = await loadConfig(root);
    expect(config.paths.cmake).toBe(root + '/code/CMakeLists.txt');
    expect(config.ext.source).toEqual(['cc']);
});

test('a library with a current descriptor explains how to migrate an old config', async () => {
    library(root, '');
    writeFiles(root, { 'crossbind.config.js': "export default { general: { name: 'paper' } };" });
    await expect(loadConfig(root)).rejects.toThrow(/paper.*crossbind.config.js.*old.*index.js/);
});

test('a source library that excludes linux does not suggest installing itself', async () => {
    const config = await consumer('prebuilt: false', { extra: "platforms: ['wasm'],", config: "output: 'executable', platforms: ['linux']" });
    await expect(prepare(config, { platform: ['linux'] })).rejects.toThrow(/paper builds no linux .*platforms.*wasm/);
});

test('a recipe sees its own staged packages by package name and their requirements, even on a debug build', async () => {
    const conan = new URL('../../../extensions/conan/index.js', import.meta.url).href;
    const dirOfPaper = root + '/node_modules/paper';
    library(dirOfPaper, "prebuilt: false, recipe: { source: 'input', build() {} }",
        "extensions: [{ ...conan({ libpng: '1.6.58' }), root: import.meta.dirname, extensions: () => [] }],", `import conan from '${conan}'; `);
    writeFiles(root, {
        'package.json': { name: 'app', type: 'module', dependencies: { paper: '*' } },
        'crossbind.config.js': `import paper from 'paper'; import conan from '${conan}';
            export default { output: 'browser', platforms: ['wasm'],
                extensions: [paper(), { ...conan({ other: '1.0.0', zlib: '1.3.2' }), root: import.meta.dirname, extensions: () => [] }] };`,
    });
    const config = await loadConfig(root);
    const [paper] = config.dependencies;
    const dir = root + '/.crossbind/conan';
    const packages = [
        { name: 'libpng', version: '1.6.58', libs: ['png'], requires: ['zlib'] },
        { name: 'zlib', version: '1.3.2', libs: ['z'], requires: [] },
        { name: 'other', version: '1.0.0', libs: ['other'], requires: [] },
    ].map(pkg => ({ ...pkg, ref: pkg.name + '/' + pkg.version, license: 'MIT' }));
    const release = 'wasm-wasm32-st-release';
    const key = dependenciesKey(config.packages.conan);
    writeSourceManifest(dir, release, { key, packages });
    // On mt, only the application needs zlib and the package exports a different archive.
    writeSourceManifest(dir, 'wasm-wasm32-mt-release', {
        key, packages: [{ ...packages[0], libs: ['png16'], requires: [] }, ...packages.slice(1)],
    });
    for (const pkg of packages) writeFiles(dir + '/packages/' + pkg.name, {
        'package.json': { name: pkg.name, version: pkg.version }, 'dist/prebuilt/CMakeLists.txt': '',
    });
    writeFiles(paper.library.root, { 'input/a': 'code' });
    attachPackageSources(config);
    attachPackageSources(config);
    const target = { platform: 'wasm', arch: 'wasm32', runtime: 'st', buildType: 'debug' };
    const { base: { deps } } = await prepareRecipe(paper, target);
    expect(Object.keys(deps)).toEqual(['libpng', 'zlib']);
    expect(deps.libpng.libs.png).toBe(dir + '/packages/libpng/dist/prebuilt/' + release + '/lib/libpng.a');
    expect(deps.zlib.libs.z).toBe(deps.zlib.dir + '/lib/libz.a');
    const mt = await prepareRecipe(paper, { ...target, runtime: 'mt' });
    expect(Object.keys(mt.base.deps)).toEqual(['libpng']);
    expect(mt.base.deps.libpng.libs.png16).toContain('/wasm-wasm32-mt-release/lib/libpng16.a');
    expect(config.allDependencies.filter(d => d.general.packageSource)).toHaveLength(3);
});

test('a language builds the library that declares the package, while the consumer only uses its bindings', async () => {
    const config = await consumer("libName: ['paper']", {
        extra: `extensions: [{
            name: 'script', root: import.meta.dirname, contract: 13,
            language: { name: 'script', files: ['script'], schemes: [], surface() {}, link() {}, isPackage: options => Boolean(options?.crate) },
            options: { crate: '.', vectors: ['point'] },
        }],`,
    });
    expect(config.dependencies[0].export).toMatchObject({ type: 'script', options: { crate: '.', vectors: ['point'] } });
    expect(config.export.type).toBe('cmake');
    expect(config.extensions.find(e => e.name === 'script').language.files).toEqual(['script']);
});

const scriptLanguage = `extensions: [{
    name: 'script', root: import.meta.dirname, contract: 13,
    language: { name: 'script', files: ['script'], schemes: [], surface() {}, link() {}, isPackage: options => Boolean(options?.crate) },
    options: { crate: '.' },
}],`;

async function paperOnAndroid(fields, extra = '') {
    library(root + '/node_modules/paper', fields, extra);
    writeFiles(root, {
        'package.json': { name: 'app', type: 'module', dependencies: { paper: '1.0.0' } },
        'crossbind.config.js': "import paper from 'paper'; export default { platforms: ['android'], extensions: [paper()] };",
    });
    const config = await loadConfig(root);
    return [config.dependencies[0], { platform: 'android', arch: 'arm64-v8a', runtime: 'mt', buildType: 'release' }];
}

test('a C or C++ library links a shared object on Android unless it asks for its static archive', async () => {
    const [paper, target] = await paperOnAndroid("libName: ['paper']");

    const archive = archiveOf(paper, target);

    expect(archive.libType).toBe('shared');
    expect(archive.libs.paper).toMatch(/\/android-arm64-v8a-mt-release\/lib\/libpaper\.so$/);
});

test('a library with no build for a processor stops the build, and names its package and the processor', async () => {
    const [paper, target] = await paperOnAndroid("libName: ['paper'], libType: 'static'");
    writeFiles(paper.paths.output, { 'prebuilt/android-arm64-v8a-mt-release/lib/libpaper.a': '' });
    const app = { allDependencies: [paper] };

    expect(() => checkLibraries(app, target)).not.toThrow();
    expect(() => checkLibraries(app, { ...target, arch: 'armeabi-v7a' })).toThrow(/paper has no build for armeabi-v7a/);
});

test('a library a language builds links the static archive its build stages, on Android too', async () => {
    const [paper, target] = await paperOnAndroid("libName: ['paper']", scriptLanguage);

    const archive = archiveOf(paper, target);

    expect(archive.libType).toBe('static');
    expect(archive.libs.paper).toMatch(/\/android-arm64-v8a-mt-release\/lib\/libpaper\.a$/);
});

test('a library a language builds cannot ask for a shared object', async () => {
    const [paper, target] = await paperOnAndroid("libName: ['paper'], libType: 'shared'", scriptLanguage);

    expect(() => archiveOf(paper, target)).toThrow('crossbind: paper cannot link shared on android.');
});

const cmake = spawnSync('cmake', ['--version'], { encoding: 'utf8' });
const [, major, minor] = cmake.stdout?.match(/cmake version (\d+)\.(\d+)/) ?? [];
// Two CMake configures, each finding the compiler: 13 to 33 s on GitHub's Windows runner.
test.runIf(major > 3 || (major === '3' && minor >= 28))('CMake explains a prebuilt target mismatch before compiling the consumer', () => {
    const source = upath.resolve(import.meta.dirname, '../src/assets/cmake');
    writeFiles(root, {
        'lib/CMakeLists.txt': 'add_library(oldname INTERFACE)\n',
        'other/CMakeLists.txt': 'add_library(other INTERFACE)\nadd_library(unrelated INTERFACE)\n',
        'source.cpp': 'int value() { return 42; }\n',
    });
    const configure = (name, archive = name) => spawnSync('cmake', [
        '-S', source, '-B', root + '/build', '-DPROJECT_NAME=probe', '-DBUILD_TYPE=STATIC',
        '-DPROJECT_TARGET_HOST=probe-x64-mt-release', '-DEXTERNAL_NATIVE_GLOB=' + root + '/source.cpp',
        `-DDEPENDS_CMAKE_PATHS=${root}/other;${root}/lib`, `-DDEPENDS_CMAKE_NAMES=other;${name}`,
        `-DDEPENDS_ARCHIVE_NAMES=other;${archive}`,
    ], { cwd: root, encoding: 'utf8' });
    const mismatch = configure('newname', 'unrelated');
    expect(mismatch.status).not.toBe(0);
    expect(mismatch.stderr.replace(/\s+/g, ' ')).toContain("did not define target 'newname'. Rebuild the library for probe-x64-mt-release");
    const match = configure('newname', 'oldname');
    expect(match.status, match.stderr).toBe(0);
}, 90000);
