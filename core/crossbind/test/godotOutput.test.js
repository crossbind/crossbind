import fs from 'node:fs';
import upath from 'upath';
import { afterEach, beforeEach, expect, test } from 'vitest';
import { makeRoot, writeFiles } from './libraryTree.js';
import godot from '../../../extensions/godot/index.js';
import { parseConfig } from '../../../extensions/godot/src/configFile.js';
import { editorFor, findGodot, programOf, templatesOf, versionOf } from '../../../extensions/godot/src/editor.js';
import { exportOf, isLower, macosFacts } from '../../../extensions/godot/src/facts.js';
import { folderFiles, gdextension, libraries } from '../../../extensions/godot/src/folder.js';
import { apiVersionOf, apiVersions, dataOf, dataSource } from '../../../extensions/godot/src/native.js';
import { filesOf, ignoreFolders, needsRecovery, presetFor, projectOf } from '../../../extensions/godot/src/project.js';
import { outputFor, outputsOf } from '../src/config/outputs.js';
import { checkCommands } from '../src/run/extensionCommands.js';

const isWindows = process.platform === 'win32';
const PROJECT = `; Engine configuration file.
config_version=5

[application]

config/name="Crossbind \\"Spike\\""
config/version="1.2.3"
config/features=PackedStringArray("4.7", "GL Compatibility")
config/icon="res://icon.svg"

[editor_plugins]

enabled=PackedStringArray("res://addons/crossbind/plugin.cfg")
`;
const presetText = (index, name, options = '', platform = 'macOS') => `[preset.${index}]

name="${name}"
platform="${platform}"
export_filter="all_resources"

[preset.${index}.options]

application/bundle_identifier="dev.crossbind.game"
${options}
`;
const VERSION_SAID = 'Godot Engine v4.7.2.stable.official.0d56c2b5e - https://godotengine.org\n4.7.2.stable.official.0d56c2b5e\n';

let root;
let game;
beforeEach(() => {
    root = makeRoot();
    game = upath.join(root, 'game');
    writeFiles(game, { 'project.godot': PROJECT, 'export_presets.cfg': presetText(0, 'macOS'), 'main.gd': 'extends Node\n', 'icon.svg': '<svg/>' });
});
afterEach(() => fs.rmSync(root, { recursive: true, force: true }));

// A Godot of its own folder, with its data beside it, as a self-contained editor keeps it.
function fakeGodot({ templates = true } = {}) {
    const tools = upath.join(root, 'tools');
    writeFiles(tools, { godot: '#!/bin/sh\n', _sc_: '', ...(templates && { 'editor_data/export_templates/4.7.2.stable/macos.zip': '' }) });
    fs.chmodSync(upath.join(tools, 'godot'), 0o755);
    return upath.join(tools, 'godot');
}

// What Godot's command line does, as far as crossbind reads it: its version, an import that writes Godot's own files
// beside the project's, and an export that makes the app.
function fakeRun(calls) {
    return (argv, options = {}) => {
        calls.push({ argv: argv.slice(1), env: options.env });
        if (argv[1] === '--version') return VERSION_SAID;
        if (argv.includes('--import')) writeFiles(game, { 'icon.svg.import': '[remap]\n' });
        const at = argv.findIndex((arg) => arg.startsWith('--export-'));
        if (at !== -1) writeFiles(argv[at + 2], { 'Contents/Info.plist': '<plist/>' });
        return '';
    };
}

function contextOf(program, calls, extra = {}) {
    return {
        platform: 'macos', buildType: 'release', targets: [{ arch: 'arm64' }, { arch: 'x64' }], number: null, needs: {},
        product: { name: 'Crossbind Spike' }, project: { root: game }, outDir: 'dist', settings: { GODOT: program },
        work: upath.join(game, '.crossbind', 'work'), run: fakeRun(calls), log: () => {}, ...extra,
    };
}

test('reads Godot\'s config as its editor writes it: escapes, arrays and values over many lines', () => {
    const config = parseConfig(`${PROJECT}
[autoload]

"quoted/key"=1
text="line one
line two \\u00e7"
script_classes=[{
"base": "Node",
"class": &"Player"
}]
after=true
`);
    expect(config.application['config/name']).toBe('Crossbind "Spike"');
    expect(config.application['config/features']).toEqual(['4.7', 'GL Compatibility']);
    expect(config.editor_plugins.enabled).toEqual(['res://addons/crossbind/plugin.cfg']);
    expect(config.autoload).toMatchObject({ 'quoted/key': 1, text: 'line one\nline two ç', after: true });
    expect(config.autoload.script_classes).toMatch(/^\[\{\n"base": "Node",[\s\S]*\}\]$/);
    expect(config[''].config_version).toBe(5);
});

test('exports with the platform\'s only preset, and asks for a name where it has more', () => {
    writeFiles(game, { 'export_presets.cfg': presetText(0, 'Windows', '', 'Windows Desktop') + presetText(1, 'Direct') });
    expect(presetFor(game, 'macos')).toMatchObject({ name: 'Direct', options: { 'application/bundle_identifier': 'dev.crossbind.game' } });
    writeFiles(game, { 'export_presets.cfg': presetText(0, 'Direct') + presetText(1, 'Store') });
    expect(() => presetFor(game, 'macos')).toThrow("as godot({ presets: { macos: 'Direct' } })");
    expect(presetFor(game, 'macos', { macos: 'Store' }).name).toBe('Store');
    expect(() => presetFor(game, 'macos', { macos: 'Steam' })).toThrow('which the project does not have: it has Direct, Store');
    fs.rmSync(upath.join(game, 'export_presets.cfg'));
    expect(() => presetFor(game, 'macos')).toThrow("no macOS export preset, which crossbind exports with: add one in Godot's Project > Export");
});

test('sees the files Godot sees, and keeps it out of a crossbind folder that lies in the project', () => {
    writeFiles(game, {
        'art/a.png': '', '.godot/imported/a.ctex': '', '.hidden/b.gd': '', '.gitignore': '', 'other/project.godot': '', 'other/c.gd': '',
        'quiet/.gdignore': '', 'quiet/d.gd': '', 'node_modules/pkg/e.gd': '',
    });
    const project = projectOf(game);
    expect(filesOf(project)).toEqual(['art/a.png', 'export_presets.cfg', 'icon.svg', 'main.gd', 'node_modules/pkg/e.gd', 'project.godot']);
    fs.mkdirSync(upath.join(game, 'dist'));
    fs.mkdirSync(upath.join(root, 'outside'));
    ignoreFolders(game, [upath.join(game, 'node_modules'), upath.join(game, 'dist'), upath.join(game, 'absent'), upath.join(root, 'outside'), game]);
    expect(filesOf(project)).toEqual(['art/a.png', 'export_presets.cfg', 'icon.svg', 'main.gd', 'project.godot']);
    expect(fs.existsSync(upath.join(game, 'dist', '.gdignore'))).toBe(true);
    expect(fs.existsSync(upath.join(root, 'outside', '.gdignore'))).toBe(false);
    expect(fs.existsSync(upath.join(game, '.gdignore'))).toBe(false);
});

test('crossbind godot ignore keeps the editor out of node_modules, as postinstall runs it: no setting, no Godot, no platform', async () => {
    fs.mkdirSync(upath.join(game, 'node_modules'));
    const extension = godot();
    expect(() => checkCommands([], [extension])).not.toThrow();
    expect(extension.commands.ignore.platform).toBeUndefined();
    const settings = new Proxy({}, { get: (_, name) => { throw new Error(`ignore read the setting ${String(name)}`); } });
    await extension.commands.ignore.run({ project: { root: game }, settings });
    expect(fs.readFileSync(upath.join(game, 'node_modules', '.gdignore'), 'utf8')).toBe('');
});

test('a project that keeps its data in a folder that is not hidden has Godot leave that folder alone', () => {
    writeFiles(game, { 'project.godot': `${PROJECT}\n[application]\n\nconfig/use_hidden_project_data_directory=false\n`, 'godot/imported/a.ctex': '' });
    expect(filesOf(projectOf(game))).not.toContain('godot/imported/a.ctex');
});

test('imports in recovery mode first only where Godot has not listed each GDExtension of the project', () => {
    expect(needsRecovery([], null)).toBe(false);
    expect(needsRecovery(['res://a.gdextension'], null)).toBe(true);
    expect(needsRecovery(['res://a.gdextension'], ['res://a.gdextension'])).toBe(false);
    expect(needsRecovery(['res://a.gdextension', 'res://b.gdextension'], ['res://a.gdextension'])).toBe(true);
});

test('sets over the preset only what crossbind is asked for: a build number and what a store needs', () => {
    const preset = presetFor(game, 'macos');
    const both = ['arm64', 'x64'];
    expect(exportOf({ preset, archs: both }).overrides).toEqual({});
    expect(exportOf({ preset, archs: both, number: 7 }).overrides).toEqual({ 'application/version': '7' });
    const signed = { ...preset, options: { ...preset.options, 'codesign/codesign': 3, 'codesign/identity': 'Developer ID Application: Example (TEAM1)' } };
    expect(exportOf({ preset: signed, archs: both, needs: { isSandboxed: true, isSigned: false, minimumSystem: '13.0' } }).overrides).toEqual({
        'codesign/entitlements/app_sandbox/enabled': true, 'codesign/codesign': 1, 'application/min_macos_version_x86_64': '13.0',
    });
    const thin = { ...preset, options: { ...preset.options, 'binary_format/architecture': 'x86_64' } };
    expect(exportOf({ preset: thin, archs: ['x64'], needs: { minimumSystem: '13.0' } }).overrides).toEqual({ 'application/min_macos_version_x86_64': '13.0' });
    expect(exportOf({ preset: { ...thin, options: { ...thin.options, 'binary_format/architecture': 'arm64' } }, archs: ['arm64'], needs: { minimumSystem: '13.0' } })
        .overrides).toEqual({});
});

test('builds the Macs the preset\'s app is for, and names the fix where the build asks for others', () => {
    const preset = presetFor(game, 'macos');
    expect(() => exportOf({ preset, archs: ['arm64'] }))
        .toThrow('as its export template holds a universal program, and this build is for arm64 alone: build it without -a.');
    const thin = { ...preset, options: { ...preset.options, 'binary_format/architecture': 'x86_64' } };
    expect(() => exportOf({ preset: thin, archs: ['arm64', 'x64'] }))
        .toThrow('makes an app for x86_64 alone, as its binary_format/architecture says, and this build is for arm64 and x64: build it with -a x64.');
    expect(isLower('11.00', '13.0')).toBe(true);
    expect(isLower('13.00', '13.0')).toBe(false);
    expect(isLower('13.1', '13.0')).toBe(false);
});

test('says what the app will be: the preset and the project settings, with what crossbind sets over them', () => {
    writeFiles(game, { 'export_presets.cfg': presetText(0, 'macOS', 'application/version="12"\napplication/app_category="Developer-tools"\n') });
    const preset = presetFor(game, 'macos');
    const project = projectOf(game);
    const settings = { XCODE_DEVELOPMENT_TEAM: 'TEAM1' };
    const facts = macosFacts({ project, preset, settings, archs: ['arm64', 'x64'] });
    expect({ ...facts, icon: upath.toUnix(facts.icon) }).toEqual({
        id: 'dev.crossbind.game', name: 'Crossbind "Spike"', version: '1.2.3', number: 12, team: 'TEAM1', icon: upath.join(game, 'icon.svg'),
        category: 'public.app-category.developer-tools', isSandboxed: false, isSigned: false, minimumSystem: '11.00',
    });
    const store = macosFacts({ project, preset, settings, archs: ['arm64', 'x64'], number: 9, needs: { isSandboxed: true, minimumSystem: '13.0' } });
    expect(store).toMatchObject({ number: 9, isSandboxed: true, minimumSystem: '13.00' });
    const thin = { ...preset, options: { ...preset.options, 'binary_format/architecture': 'arm64' } };
    expect(macosFacts({ project, preset: thin, settings, archs: ['arm64'] }).minimumSystem).toBe('13.00');
    writeFiles(game, { 'project.godot': PROJECT.replace('config/version="1.2.3"', 'config/version="1.0-beta"') });
    expect(macosFacts({ project: projectOf(game), preset, settings: {}, archs: ['arm64', 'x64'] })).toMatchObject({ version: '1.0.0', team: undefined });
});

test('reads Godot\'s version and finds its export templates beside it or in the system\'s folder for it', () => {
    expect(versionOf(VERSION_SAID)).toEqual({ text: '4.7.2.stable.official.0d56c2b5e', minor: '4.7', templates: '4.7.2.stable' });
    expect(versionOf('4.8.stable.official.abc').templates).toBe('4.8.stable');
    expect(versionOf('4.7.2.rc1.mono.official.abc').templates).toBe('4.7.2.rc1.mono');
    expect(() => versionOf('Godot')).toThrow('which crossbind cannot read');
    const version = versionOf(VERSION_SAID);
    const home = upath.join(root, 'home');
    expect(upath.toUnix(templatesOf(upath.join(root, 'Godot.app/Contents/MacOS/Godot'), version, { home, platform: 'darwin', env: {} })))
        .toBe(upath.join(home, 'Library/Application Support/Godot/export_templates/4.7.2.stable'));
    expect(upath.toUnix(templatesOf(upath.join(root, 'godot'), version, { home, platform: 'linux', env: {} })))
        .toBe(upath.join(home, '.local/share/godot/export_templates/4.7.2.stable'));
    writeFiles(root, { '._sc_': '' });
    expect(upath.toUnix(templatesOf(upath.join(root, 'Godot.app/Contents/MacOS/Godot'), version, { home, platform: 'darwin', env: {} })))
        .toBe(upath.join(root, 'editor_data/export_templates/4.7.2.stable'));
    expect(upath.toUnix(programOf('/Applications/Godot.app'))).toBe('/Applications/Godot.app/Contents/MacOS/Godot');
});

test.skipIf(isWindows)('finds Godot on the PATH, and names the fix where the editor or its template is not there', () => {
    const program = fakeGodot();
    expect(findGodot([upath.join(root, 'empty'), upath.dirname(program)].join(':'), 'linux')).toBe(program);
    const project = projectOf(game);
    const calls = [];
    expect(editorFor({ settings: { GODOT: program }, run: fakeRun(calls), platform: 'macos', project }).version.minor).toBe('4.7');
    expect(() => editorFor({ settings: {}, run: fakeRun(calls), platform: 'macos', project })).toThrow('crossbind config set GODOT <path>');
    expect(() => editorFor({ settings: { GODOT: upath.join(game, 'main.gd') }, run: fakeRun(calls), platform: 'macos', project })).toThrow('which is no program');
    expect(() => editorFor({ settings: { GODOT: program }, run: fakeRun(calls), platform: 'macos', project: { ...project, godot: '4.6' } }))
        .toThrow('the project is for Godot 4.6');
    fs.rmSync(upath.join(root, 'tools', 'editor_data'), { recursive: true });
    expect(() => editorFor({ settings: { GODOT: program }, run: fakeRun(calls), platform: 'macos', project })).toThrow("Editor > Manage Export Templates");
});

test('is the godot output of macOS, with this machine\'s Godot and a setting that names it', () => {
    const extension = godot();
    const outputs = outputsOf([extension]);
    expect(outputFor(outputs, { output: 'godot', platform: 'macos', arch: 'arm64', machine: { name: 'arm64' } })).toBeDefined();
    expect(outputFor(outputs, { output: 'godot', platform: 'linux', arch: 'x64', machine: { name: 'x64' } })).toBeUndefined();
    expect(extension.outputs.godot.image()).toBeNull();
    expect(Object.keys(extension.settings)).toEqual(['XCODE_DEVELOPMENT_TEAM', 'GODOT']);
    const facts = extension.outputs.godot.product.facts({ project: { root: game }, platform: 'macos', settings: {}, needs: {}, number: null,
        targets: [{ arch: 'arm64' }, { arch: 'x64' }] });
    expect(facts).toMatchObject({ id: 'dev.crossbind.game', minimumSystem: '11.00' });
    const work = upath.join(root, 'folder');
    fs.mkdirSync(work);
    expect(extension.outputs.godot.into.folder).toBe('addons/crossbind');
    const files = extension.outputs.godot.into.files({ project: { root: game }, work, targets: builtTargets(), run: lipo, data: {} });
    const gdextensionFile = Object.keys(files).find((file) => files[file] === 'bin/crossbind.gdextension');
    expect(parseConfig(fs.readFileSync(gdextensionFile, 'utf8')).configuration.compatibility_minimum).toBe('4.7');
});

test.skipIf(isWindows)('exports once, and again only when the project or what crossbind asks of the app changes', () => {
    const program = fakeGodot();
    const calls = [];
    writeFiles(game, { 'node_modules/pkg/e.gd': '', 'addons/crossbind/plugin.cfg': '[plugin]\n' });
    const made = extensionOutput().assemble(contextOf(program, calls));
    const app = upath.join(game, '.crossbind/work/export/Crossbind Spike.app');
    expect(Object.entries(made).map(([file, value]) => [upath.toUnix(file), value])).toEqual([[app, { name: 'Crossbind Spike.app', form: 'app' }]]);
    expect(calls.map(({ argv }) => argv.at(3) ?? argv[0])).toEqual(['--version', '--import', '--export-release']);
    expect(calls.at(-1).argv.slice(-2).map(upath.toUnix)).toEqual(['macOS', app]);
    expect(calls.at(-1).env).toEqual({ CROSSBIND_GODOT_OVERRIDES: '{}' });
    expect(fs.existsSync(upath.join(game, 'node_modules/.gdignore')) && fs.existsSync(upath.join(game, 'dist/.gdignore'))).toBe(true);
    calls.length = 0;
    extensionOutput().assemble(contextOf(program, calls));
    expect(calls.map(({ argv }) => argv[0])).toEqual(['--version']);
    writeFiles(game, { 'main.gd': 'extends Node2D\n' });
    extensionOutput().assemble(contextOf(program, calls));
    expect(calls.filter(({ argv }) => argv.includes('--export-release'))).toHaveLength(1);
    calls.length = 0;
    writeFiles(game, { 'export_presets.cfg': presetText(0, 'macOS', 'binary_format/architecture="arm64"\n') });
    const one = extensionOutput().assemble(contextOf(program, calls, { targets: [{ arch: 'arm64' }], number: 4 }));
    expect(Object.values(one)).toEqual([{ name: 'Crossbind Spike.app', form: 'app', arch: 'arm64' }]);
    expect(JSON.parse(calls.at(-1).env.CROSSBIND_GODOT_OVERRIDES)).toEqual({ 'application/version': '4' });
});

test.skipIf(isWindows)('imports in recovery mode first where a GDExtension is new, and stops where its plugin would be needed and is off', () => {
    const program = fakeGodot();
    const calls = [];
    writeFiles(game, { 'addons/native/native.gdextension': '[configuration]\n' });
    extensionOutput().assemble(contextOf(program, calls));
    expect(calls.filter(({ argv }) => argv.includes('--import')).map(({ argv }) => argv.includes('--recovery-mode'))).toEqual([true, false]);
    writeFiles(game, { 'project.godot': PROJECT.replace(/\[editor_plugins\][\s\S]*$/, '') });
    expect(() => extensionOutput().assemble(contextOf(program, [], { number: 5 })))
        .toThrow('this export takes application/version "5" over the preset\'s, which crossbind\'s Godot plugin sets: enable crossbind in Project > Project Settings > Plugins.');
});

const extensionOutput = () => godot().outputs.godot;

test('builds for the project\'s Godot, or for the newest API before a newer one, and refuses a Godot godot-cpp does not speak', () => {
    expect(apiVersions()).toEqual(['4.3', '4.4', '4.5', '4.6', '4.7', '4.8']);
    expect(apiVersionOf('4.7')).toBe('4.7');
    expect(apiVersionOf('4.10')).toBe('4.8');
    expect(() => apiVersionOf('4.2')).toThrow('godot-cpp speaks Godot 4.3 and later, and the project is for Godot 4.2');
    expect(() => apiVersionOf(undefined)).toThrow('project.godot names no Godot version');
});

test('lists the libraries\' data by its path in the data folder, and names it by one hash of its contents', () => {
    writeFiles(root, { 'gdal/share/gdal/gcs.csv': 'a', 'gdal/share/gdal/sub/b.json': 'bb', 'proj/share/proj/proj.db': 'ccc', 'other/proj/proj.db': 'ccc' });
    const data = { [upath.join(root, 'proj/share/proj')]: 'proj', [upath.join(root, 'gdal/share/gdal')]: 'gdal', [upath.join(root, 'other/proj')]: 'proj' };
    const { hash, files } = dataOf(data);
    expect(files.map(({ path, size }) => [path, size])).toEqual([['gdal/gcs.csv', 1], ['gdal/sub/b.json', 2], ['proj/proj.db', 3]]);
    expect(hash).toMatch(/^[0-9a-f]{16}$/);
    expect(dataOf({ [upath.join(root, 'proj/share/proj/proj.db')]: 'proj.db' }).files.map(({ path }) => path)).toEqual(['proj.db']);
    expect(dataOf({})).toEqual({ hash: '', files: [] });
    writeFiles(root, { 'gdal/share/gdal/gcs.csv': 'A' });
    expect(dataOf(data).hash).not.toBe(hash);
    writeFiles(root, { 'other/proj/proj.db': 'ddd' });
    expect(() => dataOf(data)).toThrow('are both the data\'s proj/proj.db');
});

test('writes the data and the environment as C++ for the library, each list ending with a null entry', () => {
    const text = dataSource({ hash: '0123456789abcdef', files: [{ path: 'gdal/"q".csv', size: 2, sha256: 'ff' }] },
        { GDAL_DATA: '_CROSSBIND_DATA_PATH_/gdal', CPL_DEBUG: 'a\\b' });
    expect(text).toContain('const char *const DATA_HASH = "0123456789abcdef";');
    expect(text).toContain('    {"gdal/\\"q\\".csv", 2, "ff"},\n    {nullptr, 0, nullptr}};');
    expect(text).toContain('    {"GDAL_DATA", "_CROSSBIND_DATA_PATH_/gdal"},\n    {"CPL_DEBUG", "a\\\\b"},\n    {nullptr, nullptr}};');
    expect(dataSource({ hash: '', files: [] }, {})).toContain('DATA_FILES[] = {\n    {nullptr, 0, nullptr}};');
    expect(() => dataSource({ hash: '', files: [] }, { 'A=B': '1' })).toThrow('environment names "A=B"');
});

test('compiles the project\'s code with godot-cpp itself, and builds no library for a game without native code', () => {
    const spec = extensionOutput();
    const work = upath.join(root, 'work');
    expect(spec.compiles).toBe(true);
    expect(spec.build({ project: { root: game }, buildType: 'debug', data: {}, env: {}, work, link: [] })).toEqual([]);
    expect(fs.existsSync(work)).toBe(false);
});

test('builds one machine\'s library with the core\'s project inside its own, once godot-cpp\'s Python is there', () => {
    const calls = [];
    const envs = [];
    const run = (argv, options = {}) => {
        calls.push(argv);
        envs.push(options.env);
        return argv[0] === 'python3' ? 'Python 3.9.6\n' : '';
    };
    const work = upath.join(root, 'work');
    const context = { project: { root: game }, buildType: 'debug', data: {}, env: { GDAL_DATA: '_CROSSBIND_DATA_PATH_/gdal' }, work, run,
        source: '/core/cmake', args: ['-DPROJECT_NAME=godot', '-DBUILD_TYPE=STATIC'], toolchain: { cmake: {} } };
    expect(extensionOutput().build(context)).toEqual({ 'libcrossbind.dylib': {} });
    expect(calls.map((argv) => argv[0])).toEqual(['python3', 'cmake', 'make']);
    expect(envs.slice(1)).toEqual([{ PYTHONDONTWRITEBYTECODE: '1' }, { PYTHONDONTWRITEBYTECODE: '1' }]);
    const args = calls[1];
    expect(upath.toUnix(args[1])).toMatch(/extensions\/godot\/cpp$/);
    expect(args.indexOf('-DBUILD_TYPE=SHARED')).toBeGreaterThan(args.indexOf('-DBUILD_TYPE=STATIC'));
    expect(args).toEqual(expect.arrayContaining(['-DCROSSBIND_CMAKE=/core/cmake', '-DGODOTCPP_API_VERSION=4.7', '-DGODOTCPP_TARGET=template_debug',
        '-DGODOTCPP_USE_HOT_RELOAD=ON']));
    expect(fs.readFileSync(upath.join(work, 'crossbind-godot-data.cpp'), 'utf8')).toContain('{"GDAL_DATA", "_CROSSBIND_DATA_PATH_/gdal"}');
    const old = (argv) => (argv[0] === 'python3' ? 'Python 3.3.7\n' : '');
    expect(() => extensionOutput().build({ ...context, run: old }))
        .toThrow('Python 3.4 or later, which this machine lacks: install Python 3 and build again. python3 says: Python 3.3.7');
    const missing = () => {
        throw new Error('spawn python3 ENOENT');
    };
    expect(() => extensionOutput().build({ ...context, run: missing })).toThrow('which this machine lacks');
});

// lipo's stand-in: the slices' texts, joined.
const lipo = (argv) => fs.writeFileSync(argv.at(-1), argv.slice(2, -2).map((file) => fs.readFileSync(file, 'utf8')).join('+'));
function builtTargets() {
    return [['debug', 'arm64', 'a'], ['debug', 'x64', 'b'], ['release', 'arm64', 'c'], ['release', 'x64', 'd']].map(([buildType, arch, text]) => {
        const work = upath.join(root, 'outputs', buildType, arch);
        writeFiles(work, { 'libcrossbind.dylib': text });
        return { platform: 'macos', buildType, arch, work, files: { 'libcrossbind.dylib': {} } };
    });
}

test('joins each build type\'s Macs into one library, named in advance but for the host\'s debug one, which its content names', () => {
    const targets = builtTargets();
    const work = upath.join(root, 'folder');
    fs.mkdirSync(work);
    const built = libraries({ work, targets, run: lipo, host: 'macos' });
    expect(built.map(({ tag, name }) => [tag, name])).toEqual([['macos.debug', expect.stringMatching(/^libcrossbind\.macos\.debug\.[0-9a-f]{16}\.dylib$/)],
        ['macos.release', 'libcrossbind.macos.release.dylib']]);
    expect(built.map(({ file }) => fs.readFileSync(file, 'utf8'))).toEqual(['a+b', 'c+d']);
    expect(libraries({ work, targets, run: lipo, host: 'linux' })[0].name).toBe('libcrossbind.macos.debug.dylib');
    writeFiles(targets[0].work, { 'libcrossbind.dylib': 'a2' });
    const again = libraries({ work, targets, run: lipo, host: 'macos' });
    expect(again[0].name).not.toBe(built[0].name);
    expect(again[1].name).toBe(built[1].name);
    expect(libraries({ work, targets: targets.map((target) => ({ ...target, files: [] })), run: lipo, host: 'macos' })).toEqual([]);
});

test('lists every target of the config in the .gdextension from the start, built or not, for the project\'s API', () => {
    const targets = [{ platform: 'macos', buildType: 'debug', arch: 'arm64' }, { platform: 'macos', buildType: 'debug', arch: 'x64' },
        { platform: 'macos', buildType: 'release', arch: 'arm64' }];
    const names = { 'macos.debug': 'libcrossbind.macos.debug.0123456789abcdef.dylib' };
    expect(parseConfig(gdextension({ api: '4.7', targets, names }))).toEqual({
        '': {},
        configuration: { entry_symbol: 'crossbind_init', compatibility_minimum: '4.7', reloadable: true },
        libraries: { 'macos.debug': 'res://addons/crossbind/bin/libcrossbind.macos.debug.0123456789abcdef.dylib',
            'macos.release': 'res://addons/crossbind/bin/libcrossbind.macos.release.dylib' },
    });
});

test('puts the libraries, their .gdextension, the data, hidden from the editor, and crossbind\'s plugin into the folder', () => {
    const targets = builtTargets();
    const work = upath.join(root, 'folder');
    fs.mkdirSync(work);
    writeFiles(root, { 'share/trial/a.txt': 'one' });
    const files = folderFiles({ work, targets, run: lipo, godot: '4.7', data: { [upath.join(root, 'share/trial')]: 'trial' }, host: 'macos' });
    const into = Object.values(files);
    expect(into.filter((name) => !/^bin\/libcrossbind\.macos\.debug\.[0-9a-f]{16}\.dylib$/.test(name)).sort()).toEqual(['bin/.gitignore',
        'bin/crossbind.gdextension', 'bin/data/.gdignore', 'bin/data/trial/a.txt', 'bin/libcrossbind.macos.release.dylib', 'export_plugin.gd',
        'plugin.cfg', 'plugin.gd']);
    expect(into).toHaveLength(9);
    expect(into.indexOf('bin/data/.gdignore')).toBeLessThan(into.indexOf('bin/data/trial/a.txt'));
    expect(Math.max(into.indexOf('bin/data/trial/a.txt'), into.indexOf('bin/libcrossbind.macos.release.dylib')))
        .toBeLessThan(into.indexOf('bin/crossbind.gdextension'));
    const extension = Object.keys(files).find((file) => files[file] === 'bin/crossbind.gdextension');
    expect(fs.readFileSync(extension, 'utf8')).toContain(into.find((name) => name.startsWith('bin/libcrossbind.macos.debug.')).slice('bin/'.length));
    expect(Object.values(folderFiles({ work, targets, run: lipo, godot: '4.7', data: {}, host: 'macos' }))).not.toContain('bin/data/.gdignore');
});

test('puts only crossbind\'s plugin into the folder of a game without a library, whichever Godot it is for', () => {
    const work = upath.join(root, 'folder');
    fs.mkdirSync(work);
    writeFiles(root, { 'share/trial/a.txt': 'one' });
    const targets = builtTargets().map((target) => ({ ...target, files: [] }));
    const files = folderFiles({ work, targets, run: lipo, godot: '4.2', data: { [upath.join(root, 'share/trial')]: 'trial' }, host: 'macos' });
    expect(Object.values(files).sort()).toEqual(['bin/.gitignore', 'export_plugin.gd', 'plugin.cfg', 'plugin.gd']);
    expect(fs.readdirSync(work)).toEqual([]);
});

test.skipIf(isWindows)('stops an export whose library is not in the folder, as Godot would export the game without it', () => {
    const program = fakeGodot();
    const built = [{ arch: 'arm64', files: { 'libcrossbind.dylib': {} } }, { arch: 'x64', files: { 'libcrossbind.dylib': {} } }];
    const extension = upath.join(game, 'addons/crossbind/bin/crossbind.gdextension');
    fs.mkdirSync(upath.join(game, 'node_modules'));
    expect(() => extensionOutput().assemble(contextOf(program, [], { targets: built })))
        .toThrow(`the release export needs the macos.release library of ${extension}, which is not there`);
    expect(fs.existsSync(upath.join(game, 'node_modules/.gdignore'))).toBe(true);
    writeFiles(game, { 'addons/crossbind/bin/crossbind.gdextension': gdextension({ api: '4.7', targets: [{ platform: 'macos', buildType: 'release' }] }) });
    expect(() => extensionOutput().assemble(contextOf(program, [], { targets: built })))
        .toThrow(`the release export needs ${upath.join(game, 'addons/crossbind/bin/libcrossbind.macos.release.dylib')}, which is not there`);
    writeFiles(game, { 'addons/crossbind/bin/libcrossbind.macos.release.dylib': '' });
    const calls = [];
    extensionOutput().assemble(contextOf(program, calls, { targets: built }));
    expect(calls.some(({ argv }) => argv.includes('--export-release'))).toBe(true);
});
