import reactNative from '../../../extensions/react-native/index.js';
import appOutput from '../../../extensions/app/index.js';
import appStore from '../../../extensions/app-store/index.js';
import googlePlay from '../../../extensions/google-play/index.js';
import androidTV from '../../../extensions/android-tv/index.js';
import fs from 'node:fs';
import cpp from '../../../extensions/cpp/index.js';
import rust from '../../../extensions/rust/index.js';
import { afterEach, beforeEach, expect, test, vi } from 'vitest';
import { makeRoot, writeFiles } from './libraryTree.js';
import { firstPlatform } from '../src/config/targets.js';
import { webTargets } from '../src/integration/pageTargets.js';
import { buildGroups, linePlatforms, prepare } from '../src/config/commands.js';
import { settingsFor } from '../src/config/settings.js';
import addExtension from '../src/actions/addExtension.js';
import loadConfig, { projectOf } from '../src/config/loadConfig.js';
import { useConfig } from '../src/config/project.js';
import { selectJobs } from '../src/config/jobs.js';

let root;
beforeEach(() => {
    root = makeRoot();
    writeFiles(root, { 'package.json': { name: '@demo/notes', type: 'module' } });
});
afterEach(() => fs.rmSync(root, { recursive: true, force: true }));

function read(fields, platform) {
    writeFiles(root, { 'crossbind.config.js': `export default { ${fields} }` });
    return loadConfig(root, undefined, { platform, isFresh: true });
}

const mixed = { output: ['browser', 'executable'], platforms: ['wasm', 'macos'] };
test('checks the whole project first, then every name on the line, including machines and stores', () => {
    const mac = { platforms: ['macos'] };
    expect(selectJobs(mixed, mac).map((job) => job.arch)).toEqual(['arm64', 'x64']);
    expect(() => selectJobs(mixed, { ...mac, output: ['browser'] })).toThrow(/browser/);
    expect(() => selectJobs({ ...mixed, output: 'browser' }, { platforms: ['wasm'] })).toThrow(/macos/);
    expect(() => selectJobs({ ...mixed, stores: ['google-play'] }, mac)).toThrow(/google-play/);
    expect(() => selectJobs({ output: 'app', extensions: [appOutput()] }, { platforms: ['macos', 'ios'], arch: ['arm64'] })).toThrow(/ios/);
    expect(() => selectJobs({}, mac)).toThrow(/-o.*output/);
    expect(() => selectJobs({ output: 'node' })).toThrow(/-p.*platforms/);
});

test('fixed threading stays fixed beside a choice, and an explicit choice needs work', () => {
    const config = { output: ['browser', 'edge'], platforms: ['wasm'], threading: 'mt' };
    expect(selectJobs(config).map((job) => [job.output, job.threading])).toEqual([['browser', 'mt'], ['edge', 'st']]);
    expect(() => selectJobs(config, { output: ['edge'], threading: ['st'] })).toThrow(/threading/);
    expect(() => selectJobs({ ...config, output: 'edge' })).toThrow(/threading/);
    expect(selectJobs({ ...mixed, arch: ({ platform }) => (platform === 'macos' ? 'arm64' : null) })
        .map((job) => job.arch)).toEqual(['wasm32', 'arm64']);
});

test.each([
    ["outdir: 'here'", /outdir.*outDir/], ["paths: {}, outDir: 'there'", /outDir/],
    ["platforms: 'wasm'", /platforms.*\['wasm'\]/], ["output: 'dist'", /dist.*outDir/],
    ["platforms: ['windows'], output: 'browser'", /browser/], ["linkFlags: 'flags'", /linkFlags/],
    ["extensions: () => false", /extensions/], ["extensions: null", /extensions/],
    ["extensions: () => ({})", /extensions/], ["threading: 'both'", /threading/],
])('rejects %s', async (fields, message) => {
    await expect(read(fields)).rejects.toThrow(message);
});

test('a target whose calls give promises decides the types, which say so when told otherwise', async () => {
    const typesOf = async (fields, platform = 'wasm') => {
        const config = await read(fields, platform);
        useConfig(config);
        return config.dts;
    };
    const onWeb = "linkFlags: ({ platform }) => (platform === 'wasm' ? ['-sJSPI'] : [])";

    expect(await typesOf('')).toBe('sync');
    expect(await typesOf("dts: 'promise'")).toBe('promise');
    expect(await typesOf(onWeb)).toBe('promise');
    // One file of types serves an app's phone and its page.
    expect(await typesOf(onWeb, 'ios')).toBe('promise');
    await expect(typesOf(`${onWeb}, dts: 'sync'`)).rejects.toThrow("with -sJSPI in linkFlags every call gives a promise. Remove dts, or set it to 'promise'.");
});

test('translates paths and evaluates per-target settings with the public names', async () => {
    const config = await read(`nativeDir: 'cpp', sourceTag: 'v{version}', output: 'node-addon', platforms: ['windows'],
        compileFlags: t => ['-D' + t.platform, String('output' in t)], linkFlags: t => [t.output],
        env: ({ machine, threading }) => ({ OS: machine.os, THREADS: threading })`);
    expect(config.general.name).toBe('notes');
    expect(config.paths.native).toEqual([root + '/cpp']);
    expect(config.paths.output).toBe(root + '/dist');
    expect(config.licenses.sourceTag).toBe('v{version}');
    const spec = config.forTarget({ platform: 'win32', arch: 'x64', runtime: 'mt', output: 'node-addon', buildType: 'debug' });
    expect(spec).toMatchObject({ env: { OS: 'windows', THREADS: 'mt' }, compileFlags: ['-Dwindows', 'false'], linkFlags: ['node-addon'] });
});

test('the page and the CLI select the same archive when a project names its own Wasm ABI', async () => {
    const config = await read(`platforms: ['wasm'], output: 'browser',
        extensions: [{ name: 'wasm', contract: 13, root: import.meta.dirname, platform: {
            host: 'macos', toolchain() {}, threading: ['st'],
            machines: { wasm32: { cpu: 'wasm32', os: 'emscripten', archInFiles: 'custom32' } },
        } }]`);
    useConfig(config);
    const [group] = buildGroups(await prepare(config, {}));
    expect(group.params.arch).toEqual(['custom32']);
    const page = webTargets(config);
    expect(page?.params.arch).toEqual(group.params.arch);
    expect(page.release.arch).toBe('custom32');
    expect(page.debug.arch).toBe('custom32');
});

test('platform lists and the children of contract 13 extensions vary independently', async () => {
    const body = `platforms: ['wasm', 'windows'], without: ['omit'], extensions: ({ platform }) => [
        { contract: 13, name: platform + '-only', root: import.meta.dirname, extensions: [
            { contract: 13, name: 'omit', root: import.meta.dirname },
            { contract: 13, name: 'both', root: import.meta.dirname, extensions: t => [
                { contract: 13, name: t.platform + '-child', root: import.meta.dirname }
            ] }
        ] }
    ]`;
    for (const platform of ['windows', 'wasm']) {
        const config = await read(body, platform);
        expect(config.extensions.map((e) => e.name)).toEqual([platform + '-only', 'both', platform + '-child']);
    }
});

test('a bad job on the second platform is caught before execution', async () => {
    const config = await read(`output: ['executable','node'], platforms: ['wasm','linux'],
        data: ({ platform }) => platform === 'linux' ? { 'absent.txt': 'data' } : {}`);
    await expect(prepare(config, {}, { building: true })).rejects.toThrow(/absent.txt/);
});

test('keeps threading, build type and machine choices with their own output', async () => {
    const config = await read(`output: ['browser', 'edge'], platforms: ['wasm'], threading: 'mt',
        arch: ({ output }) => output === 'browser' ? 'wasm64' : 'wasm32'`);
    const jobs = await prepare(config, { buildType: ['debug'] }, { building: true });
    expect(buildGroups(jobs).map(({ binaries, params }) => [binaries, params.arch, params.runtime, params.buildType]))
        .toEqual([[['browser'], ['wasm64'], ['mt'], ['debug']], [['edge'], ['wasm32'], ['st'], ['debug']]]);
});

test("Android's 32-bit machine builds for a TV app, for a library's own package, which a TV app may link, and for who names it", () => {
    const android = { platforms: ['android'] };
    const archesOf = (...given) => selectJobs(...given).map((job) => job.arch);
    const television = { ...android, extensions: [appOutput(), androidTV({ banner: 'banner.png' })] };

    expect(archesOf({ ...android, output: 'app', extensions: [appOutput()] })).toEqual(['arm64', 'x64']);
    expect(archesOf({ ...television, output: 'app' })).toEqual(['arm64', 'x64']);
    expect(archesOf({ ...television, output: 'android-tv' })).toEqual(['arm64', 'x64', 'arm']);
    expect(archesOf({ ...television, output: 'android-tv' }, { arch: ['arm'] })).toEqual(['arm']);
    expect(new Set(archesOf(android, {}, { library: true }))).toEqual(new Set(['arm64', 'x64', 'arm']));
    expect(new Set(archesOf({ platforms: ['wasm'] }, {}, { library: true }))).toEqual(new Set(['wasm32']));
    expect(new Set(archesOf({ ...android, arch: ['arm64', 'x64'] }, {}, { library: true }))).toEqual(new Set(['arm64', 'x64']));
    expect(() => selectJobs({ ...television, output: 'app' }, { arch: ['arm'] })).toThrow(/'arm' on the command line has nothing to do/);
    expect(() => selectJobs({ ...android, output: 'android-tv', extensions: [appOutput()] })).toThrow(/unknown output 'android-tv'/);
});

test("an output builds its platform's optional machines by itself with optIn: false alone, not with a function that answers no", () => {
    const archesOf = (optIn) => {
        const maker = { name: 'maker', contract: 15, root: import.meta.dirname, outputs: { parts: { runsOn: ({ platform }) => platform === 'android', optIn, build: () => ({}) } } };
        return selectJobs({ platforms: ['android'], output: 'parts', extensions: [maker] }).map((job) => job.arch);
    };

    expect(archesOf(undefined)).toEqual(['arm64', 'x64']);
    expect(archesOf(() => false)).toEqual(['arm64', 'x64']);
    expect(archesOf(({ arch }) => arch === 'x64')).toEqual(['arm64']);
    expect(archesOf(false)).toEqual(['arm64', 'x64', 'arm']);
    expect(() => archesOf(true)).toThrow('parts.optIn must be a function, or false.');
});

test('a project may pass every variable, a library cannot opt in on its behalf', () => {
    expect(settingsFor({ passEnv: ['*'] }, {})).toEqual({ passEnv: ['*'] });
    expect(() => settingsFor({ passEnv: () => ['*'] }, {}, { library: true })).toThrow(/passEnv/);
});

test('only one extension opens a channel and every gift has a receiver', async () => {
    const one = "{ name:'one', contract:13, root:import.meta.dirname, opens:['one:theme'] }";
    const two = "{ name:'two', contract:13, root:import.meta.dirname, gives:{ 'one:theme': {} } }";
    await expect(read(`extensions: [${two}]`)).rejects.toThrow(/one:theme/);
    await expect(read(`extensions: [${one}, ${one.replace("name:'one'", "name:'more'")}]`)).rejects.toThrow(/one and more/);
    const config = await read(`extensions: [${one}, ${two}]`);
    expect(config.extensions[1].gives).toEqual({ 'one:theme': {} });
});

function install() {
    writeFiles(root, {
        'package.json': { name: 'notes', type: 'module', dependencies: { '@demo/paper': '1.0.0' } },
        'node_modules/@demo/paper/package.json': {
            name: '@demo/paper', type: 'module', version: '1.0.0', keywords: ['crossbind-extension'],
            exports: { '.': { import: './index.js' } },
        },
        'node_modules/@demo/paper/index.js': `export default options => ({
            name: 'paper', root: import.meta.dirname, contract: 13, options,
            features: ({ platform }) => ({ ink: platform === 'wasm' }),
            extensions: ({ features }) => features.ink ? [{ name: 'ink', contract: 13, root: import.meta.dirname }] : [],
            library: { packages: { wasm: 'paper-web', macos: 'paper-mac' } },
        });`,
        'node_modules/paper-web/package.json': { name: 'paper-web', dependencies: { '@demo/paper': '1.0.0' } },
    });
}

test('add imports the main module, declares even a hoisted platform package and lists the call once', async () => {
    install();
    writeFiles(root, { 'package.json': { name: 'notes', type: 'module' } });
    const config = await read("platforms: ['wasm'], extensions: ({ platform }) => []");
    const calls = [];
    const spawn = (manager, args) => {
        calls.push([manager, args]);
        const devDependencies = { '@demo/paper': '1.0.0', ...(calls.length === 2 && { 'paper-web': '1.0.0' }) };
        writeFiles(root, { 'package.json': { ...config.package, devDependencies } });
        return { status: 0 };
    };
    const add = () => addExtension('@demo/paper', { config, spawn, env: {}, platform: 'linux' });
    expect(await add()).toMatchObject({ isListed: false, platforms: ['wasm'] });
    expect(await add()).toMatchObject({ isListed: true });
    expect(calls).toEqual([['npm', ['install', '-D', '@demo/paper']], ['npm', ['install', '-D', 'paper-web@1.0.0']]]);
    expect(fs.readFileSync(root + '/crossbind.config.js', 'utf8')).toContain("import paper from '@demo/paper'");
    const loaded = await loadConfig(root, undefined, { isFresh: true });
    expect(loaded.extensions.map((e) => e.name)).toEqual(['ink']);
    expect(loaded.dependencies[0].package.name).toBe('paper-web');
});

test('add chooses a conditional root export even when the package still offers a legacy extension', async ({ onTestFinished }) => {
    writeFiles(root, {
        'package.json': { name: 'notes', type: 'module', devDependencies: { '@demo/clipboard': '1.0.0' } },
        'node_modules/@demo/clipboard/package.json': {
            name: '@demo/clipboard', type: 'module', version: '1.0.0', keywords: ['crossbind-extension'],
            crossbind: { extension: './crossbind.extension.js' },
            exports: { '.': { types: './index.d.ts', default: './extension.js' }, './crossbind.extension.js': './crossbind.extension.js' },
        },
        'node_modules/@demo/clipboard/extension.js': "export default () => ({ name: 'clipboard', root: import.meta.dirname, contract: 13 });",
        'node_modules/@demo/clipboard/crossbind.extension.js': "export default () => ({ name: 'clipboard', root: import.meta.dirname, contract: 11 });",
    });
    const config = await read("platforms: ['wasm'], extensions: []");
    config.extensions.push({ name: 'shell', host: {} });
    const log = vi.spyOn(console, 'log').mockImplementation(() => {});
    onTestFinished(() => log.mockRestore());
    await addExtension('@demo/clipboard', { config, spawn: () => { throw Error('unexpected install'); } });
    expect(log).toHaveBeenLastCalledWith('crossbind: listed @demo/clipboard in crossbind.config.js as clipboard().');
    expect(fs.readFileSync(root + '/crossbind.config.js', 'utf8')).toContain("import clipboard from '@demo/clipboard'");
});

test('an old extension field cannot stand in for the keyword on a contract 13 package', async () => {
    install();
    writeFiles(root, {
        'node_modules/@demo/paper/package.json': {
            name: '@demo/paper', type: 'module', version: '1.0.0', crossbind: { extension: './index.js' },
        },
        'crossbind.config.js': "import paper from '@demo/paper'; export default { extensions:[paper()] };",
    });
    await expect(loadConfig(root)).rejects.toThrow(/keywords/);
});

test('a library package supplies the platform and its own extensions without a config', async () => {
    install();
    writeFiles(root, { 'pnpm-workspace.yaml': 'packages: []' });
    const config = await loadConfig(root + '/node_modules/paper-web');
    expect(projectOf(config).library).toBe(true);
    expect(config.general.name).toBe('paper');
    expect(config.extensions.map((e) => e.name)).toEqual(['ink']);
    const jobs = await prepare(config, {});
    expect(jobs.map((job) => job.threading)).toEqual(['st', 'mt']);
    await expect(prepare(config, { platform: ['linux'] })).rejects.toThrow(/wasm/);
});

test('the project chooses a library feature and must declare its platform package', async () => {
    install();
    writeFiles(root, { 'crossbind.config.js': `import paper from '@demo/paper';
        export default { platforms:['wasm'], output:'node', extensions:[paper({features:{ink:false}})] };` });
    const config = await loadConfig(root);
    expect(config.extensions).toHaveLength(0);
    await expect(prepare(config, {}, { building: true })).rejects.toThrow(/paper-web.*package.json/);
});

test('release and debug share the addon loader, which picks release when both are built', () => {
    const config = { output: 'node-addon', platforms: ['linux'] };
    const line = { buildType: ['release', 'debug'] };
    const groups = buildGroups(selectJobs(config, line));
    expect(groups).toHaveLength(1);
    expect(groups[0].params.buildType).toEqual(['release', 'debug']);
    const split = buildGroups(selectJobs({ ...config, arch: (t) => (t.buildType === 'debug' ? 'arm64' : 'x64') }, line));
    expect(split.map((group) => group.params.arch)).toEqual([['arm64'], ['x64']]);
});

test('both languages offer contract 13 alongside the former entry points', () => {
    expect(cpp({ headerDir: 'include', moduleDir: ['modules'] })).toMatchObject({
        contract: 13, options: { paths: { header: ['include'], module: ['modules'] } },
    });
    expect(rust({ crate: '.' })).toMatchObject({ contract: 13, options: { crate: '.' } });
    expect(() => cpp({ paths: {} })).toThrow(/headerDir/);
    expect(() => cpp({ moduleDir: [] })).toThrow(/moduleDir/);
});

test('requires a platform before add can install a package', async () => {
    const config = await read('');
    await expect(addExtension('paper', { config, spawn: () => { throw Error('unexpected install'); } })).rejects.toThrow(/-p.*platforms/);
});

test('a platform package cannot name a directory outside its package tree', async () => {
    await expect(read(`platforms: ['wasm'], extensions: [{name:'paper', contract:13, root:import.meta.dirname,
        library:{packages:{wasm:'../outside'}}}]`)).rejects.toThrow(/library.packages/);
});

test('an impossible store or explicit platform fails while a narrower upload can skip a configured store', () => {
    const app = { output: 'app', platforms: ['ios', 'android'], stores: ['app-store', 'google-play'],
        extensions: [appOutput(), appStore(), googlePlay()] };
    const line = { platforms: ['ios'] };
    const upload = { upload: true };
    expect(() => selectJobs({ ...app, extensions: [appOutput()] }, line, upload)).toThrow(/app-store/);
    expect(() => selectJobs({ ...app, extensions: [appOutput()], stores: ['custom'] }, line, upload)).toThrow(/custom/);
    expect(selectJobs(app, line, upload)).toMatchObject([{ store: 'app-store', arch: 'device' }]);
    expect(() => selectJobs(app, { ...line, stores: ['google-play'] }, upload)).toThrow();
    expect(() => selectJobs({ ...app, stores: ['microsoft-store'] }, line, upload)).toThrow(/microsoft-store/);
});

test('threads, build type and arch are available without a filename alias in the callback', async () => {
    const config = await read(`platforms: ['ios'], output: 'app', extensions: [{ name: 'example', contract: 13, root: import.meta.dirname, outputs: { app: { runsOn: () => true, build() {} } } }],
        env: t => ({ CPU: t.machine.cpu, SLICE: t.arch, SDK: t.machine.sdk }),
        linkFlags: t => t.buildType === 'release' ? ['-lz'] : null`);
    const spec = config.forTarget({ platform: 'ios', arch: 'iphonesimulator', runtime: 'mt', output: 'app', buildType: 'debug' });
    expect(spec).toEqual({ env: { CPU: 'aarch64', SLICE: 'simulator', SDK: 'iphonesimulator' } });
});

test.each(['commonjs', undefined, 'module'])('add creates an importable config for package type %s', async (type) => {
    install();
    writeFiles(root, { 'package.json': { name: 'notes', type, dependencies: { '@demo/paper': '1.0.0', 'paper-web': '1.0.0' } } });
    const config = await loadConfig(root);
    await addExtension('@demo/paper', { config, platforms: ['wasm'], spawn: () => { throw Error('unexpected install'); } });
    expect(fs.existsSync(root + (type === 'module' ? '/crossbind.config.js' : '/crossbind.config.mjs'))).toBe(true);
    const loaded = await loadConfig(root, undefined, { platform: 'wasm' });
    expect(loaded.dependencies[0].general.name).toBe('paper');
});

test('without can name a child on another platform, but must match somewhere', async () => {
    const body = `platforms: ['wasm', 'windows'], extensions: ({ platform }) => platform === 'wasm' ? [] : [
        { contract: 13, name: 'parent', root: import.meta.dirname, extensions: [
            { contract: 13, name: 'child', root: import.meta.dirname }
        ] }
    ]`;
    await expect(read(body + ", without: ['child']")).resolves.toMatchObject({ extensions: [] });
    await expect(read(body + ", without: ['child', 'misspelled']")).rejects.toThrow(/without.*misspelled/);
});

test.each(['app', 'node-addon', 'executable', 'wasi-cli', 'wasi-http', 'react-native', 'react-native-module'])('a suggested platform can build %s', (output) => {
    const extensions = [appOutput(), reactNative()];
    let suggestion;
    try {
        selectJobs({ output, extensions });
    } catch (error) {
        suggestion = error.message.match(/-p (\w+)/)?.[1];
    }
    expect(suggestion).toBeTruthy();
    expect(selectJobs({ output, extensions }, { platforms: [suggestion] }).length).toBeGreaterThan(0);
});

test('a platform error names the public setting or the flag that supplied it', async () => {
    const config = await read(`platforms: ['macos'], output: 'executable',
        extensions: [{ contract: 13, name: 'touch', root: import.meta.dirname, platforms: ['ios'] }]`);
    await expect(prepare(config, {})).rejects.toThrow(/platforms.*macos.*leave out touch/);
    await expect(prepare(config, { platform: ['macos'] })).rejects.toThrow(/-p macos.*touch/);
});

test('only a named native directory must exist before building', async () => {
    const config = await read("platforms: ['wasm'], output: 'node', nativeDir: ['src', 'src/nativ']");
    fs.mkdirSync(root + '/src', { recursive: true });
    await expect(prepare(config, {}, { building: true })).rejects.toThrow(/nativeDir.*nativ/);
    expect(linePlatforms(undefined, { CROSSBIND_PLATFORM: '' })).toBeUndefined();
    expect(firstPlatform(['build'], { CROSSBIND_PLATFORM: '' })).toBeUndefined();
});

test('an app command and its bundler select the app graph before looking for the page', () => {
    const env = { CROSSBIND_APP_PLATFORM: 'ios' };
    expect(firstPlatform(['app', 'build', '-p', 'macos'], env)).toBe('macos');
    expect(firstPlatform(['app', 'dev', '--platform=android', '--', '-p', '3000'], env)).toBe('android');
    expect(firstPlatform(['app', 'build'], env)).toBe('ios');
    expect(firstPlatform(['build'], { ...env, CROSSBIND_APP_BUILD: '1' })).toBe('ios');
    expect(firstPlatform([], env)).toBe('ios');
    expect(firstPlatform(['app', 'dev'], {})).toBe(firstPlatform([], { CROSSBIND_APP_BUILD: '1' }));
    expect(firstPlatform([], { CROSSBIND_APP_BUILD: '1' })).toBeTruthy();
});

test.each(['build', 'licenses', 'add'])('%s prefers the first explicit platform over inherited app settings', (command) => {
    const env = { CROSSBIND_APP_PLATFORM: 'ios', CROSSBIND_PLATFORM: 'linux' };
    expect(firstPlatform([command, '-p', 'wasm,linux'], env)).toBe('wasm');
    expect(firstPlatform([command, '--platform=wasm'], { CROSSBIND_APP_BUILD: '1' })).toBe('wasm');
    expect(firstPlatform([command, '-p', 'wasm', '-p', 'linux'], env)).toBe('wasm');
    expect(firstPlatform([command, '--', '-p', '3000'], env)).toBe('ios');
});

test.each(['null', 'undefined'])('an extensions function returning %s leaves the platform without extensions', async (value) => {
    const config = await read("platforms: ['wasm'], output: 'browser', extensions: () => " + value);
    expect(config.extensions).toEqual([]);
});

test('without finds a child on a different platform in a CLI or CI matrix', async () => {
    const body = `output: ['node', 'node-addon'], extensions: ({ platform }) => ({ wasm: [], macos: [
        { contract: 13, name: 'parent', root: import.meta.dirname, extensions: [
            { contract: 13, name: 'child', root: import.meta.dirname }
        ] }
    ] })[platform]`;
    for (const platform of [firstPlatform(['build', '-p', 'wasm'], {}), firstPlatform(['licenses'], { CROSSBIND_PLATFORM: 'wasm' })]) {
        await expect(read(body + ", without: ['child']", platform)).resolves.toMatchObject({ extensions: [] });
    }
    await expect(read(body + ", without: ['childd']", 'wasm')).rejects.toThrow(/without.*childd/);
    await expect(read(body + ", platforms: ['wasm', 'linux'], without: ['child']", 'wasm')).rejects.toThrow(/without.*child/);
});

test.each([11, 12])('rejects contract %i before loading children, even transitively', async contract => {
    const old = `{ name: 'previous', root: import.meta.dirname, contract: ${contract}, extensions() { throw Error('called'); } }`;
    await expect(read(`extensions: [${old}]`, 'wasm')).rejects.toThrow(/older than this crossbind's 13/);
    await expect(read(`extensions: [{ name: 'parent', contract: 13, root: import.meta.dirname, extensions: [${old}] }]`, 'wasm'))
        .rejects.toThrow(/older than this crossbind's 13/);
});

test('each platform supplies its own outputs, even if the other platform was loaded first', async () => {
    const config = await read(`platforms: ['wasm', 'macos'], output: ['browser', 'desktop'],
        extensions: ({ platform }) => platform === 'macos' ? [{
            name: 'shell', contract: 13, root: import.meta.dirname,
            outputs: { desktop: { runsOn: () => true, build() {} } },
        }] : []`, 'wasm');
    const jobs = await prepare(config, {});
    expect(jobs.map(job => [job.platform, job.output])).toEqual([
        ['wasm', 'browser'], ['macos', 'desktop'], ['macos', 'desktop'],
    ]);
    await expect(prepare(config, { output: ['desktop'], platform: ['wasm'] })).rejects.toThrow(/desktop/);
});

test.each(['wasm', 'macos', 'windows'])('each platform is checked with its own outputs when %s is loaded first', async (first) => {
    const project = (output) => read(`platforms: ['wasm', 'macos', 'windows'], output: ${output},
        extensions: ({ platform }) => platform === 'wasm' ? [] : [{
            name: platform + '-shell', contract: 13, root: import.meta.dirname,
            outputs: { desktop: { runsOn: (job) => job.platform === platform, build() {} } },
        }]`, first);
    const made = async (options) => [...new Set((await prepare(await project("['browser', 'desktop']"), options)).map((job) => job.platform + ' ' + job.output))];
    expect(await made({})).toEqual(['wasm browser', 'macos desktop', 'windows desktop']);
    expect(await made({ platform: ['macos'] })).toEqual(['macos desktop']);
    await expect((async () => prepare(await project("'desktop'"), {}))()).rejects.toThrow(/'wasm' in crossbind.config.js has nothing to do/);
});

test('an output name alone does not install its provider', () => {
    expect(() => selectJobs({ output: 'app', platforms: ['macos'] })).toThrow(/unknown output 'app'/);
    expect(() => selectJobs({ output: 'react-native', platforms: ['ios'] })).toThrow(/unknown output 'react-native'/);
});
