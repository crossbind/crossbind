import { execFileSync, spawnSync } from 'node:child_process';
import fs from 'node:fs';
import upath from 'upath';
import { afterEach, beforeEach, expect, test, vi } from 'vitest';
import { makeRoot, writeFiles } from './libraryTree.js';
import godot from '../../../extensions/godot/index.js';
import { parseConfig } from '../../../extensions/godot/src/configFile.js';
import { editorFor, findGodot, programOf, templatesOf, versionOf } from '../../../extensions/godot/src/editor.js';
import { androidSigner } from '../../../extensions/godot/src/androidSigner.js';
import { androidExport, androidFacts, exportOf, formOf, isLower, macosFacts } from '../../../extensions/godot/src/facts.js';
import { folderFiles, gdextension, libraries } from '../../../extensions/godot/src/folder.js';
import { apiVersionOf, apiVersions, dataOf, dataSource } from '../../../extensions/godot/src/native.js';
import godotOutput from '../../../extensions/godot/src/output.js';
import { filesOf, ignoreFolders, needsRecovery, presetFor, projectOf } from '../../../extensions/godot/src/project.js';
import { outputFor, outputsOf } from '../src/config/outputs.js';
import { selectJobs } from '../src/config/jobs.js';
import { jobsFor } from '../src/config/targets.js';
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

// Godot's editor ends the adb server as it closes: on another port, the one that holds the open devices stays.
const ownAdb = { ANDROID_ADB_SERVER_PORT: '5039' };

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
        product: { name: 'Crossbind Spike' }, project: { root: game, name: 'spike' }, outDir: 'dist', settings: { GODOT: program },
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
    expect(presetFor(game, 'windows').name).toBe('Windows');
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

test('finds Godot on a Windows PATH by its executable suffix', () => {
    const tools = upath.join(root, 'tools');
    writeFiles(tools, { 'godot4.exe': '' });
    expect(upath.toUnix(findGodot([game, tools].join(';'), 'win32'))).toBe(upath.join(tools, 'godot4.exe'));
});

test.skipIf(isWindows)('looks for the template of the requested build and CPU, even when exporting from another host', () => {
    const program = fakeGodot();
    const options = { settings: { GODOT: program }, run: fakeRun([]), project: projectOf(game), arch: 'x64', buildType: 'release' };
    expect(() => editorFor({ ...options, platform: 'windows' })).toThrow('windows_release_x86_64.exe');
    writeFiles(root, { 'tools/editor_data/export_templates/4.7.2.stable/windows_release_x86_64.exe': '' });
    expect(editorFor({ ...options, platform: 'windows' }).program).toBe(program);
    expect(() => editorFor({ ...options, platform: 'windows', buildType: 'debug' })).toThrow('windows_debug_x86_64.exe');
    expect(() => editorFor({ ...options, platform: 'linux', arch: 'arm64' })).toThrow('linux_release.arm64');
});

test('offers a universal Mac app and x64 and ARM64 desktop apps with their own platform toolchains', () => {
    const extension = godot();
    const outputs = outputsOf([extension]);
    expect(outputFor(outputs, { output: 'godot', platform: 'macos', arch: 'arm64', machine: { name: 'arm64' } })).toBeDefined();
    for (const platform of ['windows', 'linux']) {
        for (const arch of ['x64', 'arm64']) {
            const desktop = outputFor(outputs, { output: 'godot', platform, arch });
            expect(desktop.forms[platform]).toEqual(['app']);
            expect(desktop.image({ platform })).toBeUndefined();
        }
        expect(outputFor(outputs, { output: 'godot', platform, arch: 'ia32' })).toBeUndefined();
    }
    expect(extension.outputs.godot.image({ platform: 'macos' })).toBeNull();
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

test.each(['windows', 'linux'])('Godot on %s selects only x64 by default, before preparing its native dependencies', platform => {
    for (const addonOnly of [false, true]) {
        const extensions = [godot({ addonOnly })];
        const project = { platforms: [platform], output: 'godot', extensions };
        const arches = jobs => jobs.map(job => job.arch).sort();
        expect(arches(selectJobs(project))).toEqual(['x64']);
        expect(arches(selectJobs({ ...project, arch: 'arm64' }))).toEqual(['arm64']);
        expect(arches(selectJobs(project, { arch: ['arm64'] }))).toEqual(['arm64']);
        expect(arches(selectJobs({ ...project, arch: () => ['arm64', 'x64'] }))).toEqual(['arm64', 'x64']);
        expect(arches(jobsFor(extensions).filter(job => job.output === 'godot' && job.platform === platform && job.buildType === 'release')))
            .toEqual(['arm64', 'x64']);
        expect(arches(selectJobs({ ...project, output: 'node-addon' }))).toEqual(['arm64', 'x64']);
    }
});

test('Godot retains universal Mac and Android defaults independently of desktop selection', () => {
    const arches = (platform, options) => selectJobs({ output: 'godot', platforms: [platform], extensions: [godot(options)] })
        .map(job => job.arch).sort();
    expect(arches('macos')).toEqual(['arm64', 'x64']);
    expect(arches('android')).toEqual(['arm64']);
    expect(arches('android', { androidBundle: true })).toEqual(['arm64', 'x64']);
});

test.each([['linux', 'Linux'], ['windows', 'Windows Desktop']])("the build's CPU picks between a project's two %s presets", (platform, display) => {
    const arm = 'binary_format/architecture="arm64"';
    writeFiles(game, { 'export_presets.cfg': presetText(0, 'PC', '', display) + presetText(1, 'Steam Frame', arm, display) + presetText(2, 'Quest', '', 'Android') });
    const picked = (archs, named) => presetFor(game, platform, named, archs).name;
    expect([picked(['x64']), picked(['arm64'])]).toEqual(['PC', 'Steam Frame']);
    expect(picked(['arm64'], { [platform]: 'PC' })).toBe('PC');
    for (const archs of [undefined, ['x64', 'arm64']]) expect(() => picked(archs)).toThrow('PC, Steam Frame: name the one');

    const extension = godot();
    const project = { root: game, name: 'spike' };
    const facts = (...archs) => extension.outputs.godot.product.facts({ platform, project, targets: archs.map(arch => ({ arch })) });
    expect([facts('x64').executable, facts('arm64').executable]).toEqual(platform === 'linux' ? ['spike.x86_64', 'spike.arm64'] : ['spike.exe', 'spike.exe']);
    const doctor = (arch) => extension.doctor({ project, config: { platforms: [platform], output: 'godot', arch } });
    for (const arch of [undefined, 'arm64']) expect(doctor(arch)).toEqual([{ ok: 'project.godot for Godot 4.7' }]);

    writeFiles(game, { 'export_presets.cfg': presetText(0, 'Frame A', arm, display) + presetText(1, 'Frame B', arm, display) });
    for (const arch of ['x64', 'arm64']) expect(() => picked([arch])).toThrow('Frame A, Frame B: name the one');
});

test('prepares an editor library for a host with no export preset or templates', () => {
    expect(() => godot({ addonOnly: 'false' })).toThrow('takes a boolean');
    const outputs = outputsOf([godot({ addonOnly: true })]);
    const spec = outputFor(outputs, { output: 'godot', platform: 'linux', arch: 'x64' });
    expect(spec.product.facts({ project: { root: game }, platform: 'linux' })).toEqual({});
    expect(spec.assemble).toBeUndefined();
    expect(spec.forms).toBeUndefined();
    const work = upath.join(root, 'editor');
    fs.mkdirSync(work);
    const files = spec.into.files({ project: { root: game }, work, targets: [desktopTarget('linux', 'x64', 'debug')], data: {} });
    expect(Object.values(files)).toContain('bin/crossbind.gdextension');
    expect(Object.values(files)).toContainEqual(expect.stringMatching(/^bin\/libcrossbind\.linux\.debug\.x86_64(\.[0-9a-f]{16})?\.so$/));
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
    expect(calls.at(-1).env).toEqual({ ...ownAdb, CROSSBIND_GODOT_OVERRIDES: '{}' });
    expect(calls.at(-2).env).toEqual(ownAdb);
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
    const context = { project: { root: game }, platform: 'macos', arch: 'arm64', buildType: 'debug', data: {}, env: { GDAL_DATA: '_CROSSBIND_DATA_PATH_/gdal' }, work, run,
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
    for (const [platform, file] of [['windows', 'libcrossbind.dll'], ['linux', 'libcrossbind.so']]) {
        calls.length = 0;
        expect(extensionOutput().build({ ...context, platform, arch: 'x64' })).toEqual({ [file]: {} });
        expect(calls[1]).toContain(`-DCROSSBIND_GODOT_FILE=${file}`);
    }
    calls.length = 0;
    expect(extensionOutput().build({ ...context, platform: 'android', toolchain: { cmake: { ANDROID_STL: 'c++_shared' } } }))
        .toEqual({ 'libcrossbind.so': {} });
    expect(calls[1].indexOf('-DANDROID_STL=c++_static')).toBeGreaterThan(calls[1].indexOf('-DANDROID_STL=c++_shared'));
    const old = (argv) => (argv[0] === 'python3' ? 'Python 3.3.7\n' : '');
    expect(() => extensionOutput().build({ ...context, run: old }))
        .toThrow('Python 3.4 or later, which this machine lacks: install Python 3 and build again. python3 says: Python 3.3.7');
    const missing = () => {
        throw new Error('spawn python3 ENOENT');
    };
    expect(() => extensionOutput().build({ ...context, run: missing })).toThrow('which this machine lacks');
});

test('optimizes the C++ of a debug build for Android, unless the project sets those flags', () => {
    const flagsOf = (change = {}) => {
        const calls = [];
        const run = (argv) => {
            calls.push(argv);
            return argv[0] === 'python3' ? 'Python 3.9.6\n' : '';
        };
        extensionOutput().build({ project: { root: game }, platform: 'android', arch: 'arm64', buildType: 'debug', data: {}, env: {}, work: upath.join(root, 'work'), run,
            source: '/core/cmake', args: [], toolchain: { cmake: {} }, ...change });
        return calls.find((argv) => argv[0] === 'cmake').filter((arg) => /FLAGS/.test(arg));
    };
    expect(flagsOf()).toEqual(['-DCMAKE_C_FLAGS_DEBUG=-O2', '-DCMAKE_CXX_FLAGS_DEBUG=-O2']);
    expect(flagsOf({ toolchain: { cmake: { CMAKE_CXX_FLAGS_DEBUG: '-O0' } } })).toEqual(['-DCMAKE_C_FLAGS_DEBUG=-O2', '-DCMAKE_CXX_FLAGS_DEBUG=-O0']);
    expect(flagsOf({ args: ['-DCMAKE_CXX_FLAGS_DEBUG=-O0'] }).at(-1)).toBe('-DCMAKE_CXX_FLAGS_DEBUG=-O0');
    expect(flagsOf({ buildType: 'release' })).toEqual([]);
    expect(flagsOf({ platform: 'macos' })).toEqual([]);
});

test('trims godot-cpp to the build profile the project names, and builds again when the profile changes', () => {
    const calls = [];
    const run = (argv) => {
        calls.push(argv);
        return argv[0] === 'python3' ? 'Python 3.9.6\n' : '';
    };
    const context = { project: { root: game }, platform: 'macos', arch: 'arm64', buildType: 'debug', data: {}, env: {}, work: upath.join(root, 'work'), run,
        source: '/core/cmake', args: ['-DPROJECT_NAME=godot'], toolchain: { cmake: {} } };
    const spec = godot({ buildProfile: 'godot/profile.json' }).outputs.godot;
    const profile = upath.join(game, 'godot/profile.json');
    expect(() => spec.build(context)).toThrow("crossbind: godot({ buildProfile: 'godot/profile.json' }) names no file");
    writeFiles(game, { 'godot/profile.json': '{"enabled_classes":["Node"]}' });
    spec.build(context);
    expect(upath.toUnix(calls.find((argv) => argv[0] === 'cmake').find((arg) => arg.startsWith('-DGODOTCPP_BUILD_PROFILE=')))).toBe(`-DGODOTCPP_BUILD_PROFILE=${profile}`);
    expect(spec.inputs({ project: { root: game } }).map(upath.toUnix)).toContain(profile);
    calls.length = 0;
    extensionOutput().build(context);
    expect(calls.find((argv) => argv[0] === 'cmake').filter((arg) => arg.includes('BUILD_PROFILE'))).toEqual(['-UGODOTCPP_BUILD_PROFILE']);
    calls.length = 0;
    const manual = '-DGODOTCPP_BUILD_PROFILE=manual.json';
    extensionOutput().build({ ...context, args: [...context.args, manual] });
    expect(calls.find((argv) => argv[0] === 'cmake').filter((arg) => arg.includes('BUILD_PROFILE'))).toEqual(['-UGODOTCPP_BUILD_PROFILE', manual]);
    for (const buildProfile of [true, '']) expect(() => godot({ buildProfile })).toThrow('crossbind: godot({ buildProfile }) takes the path of a JSON file');
});

test('tells what its configure reads, and leaves a data file that says the same', () => {
    const calls = [];
    const run = (argv, options) => {
        calls.push([argv, options]);
        return argv[0] === 'python3' ? 'Python 3.9.6\n' : '';
    };
    const work = upath.join(root, 'work');
    const context = { project: { root: game }, platform: 'macos', arch: 'arm64', buildType: 'debug', data: {}, env: { LEVEL: '1' }, work, run,
        source: '/core/cmake', args: ['-DPROJECT_NAME=godot'], toolchain: { cmake: {} } };
    writeFiles(game, { 'profile.json': '{"enabled_classes":["Node"]}' });
    const spec = godot({ buildProfile: 'profile.json' }).outputs.godot;
    const data = upath.join(work, 'crossbind-godot-data.cpp');
    const build = (env) => {
        spec.build({ ...context, env });
        return fs.statSync(data).mtimeMs;
    };

    build({ LEVEL: '1' });
    const [, { reads, env }] = calls.find(([argv]) => argv[0] === 'cmake');
    expect(reads.map(upath.toUnix)).toEqual([expect.stringMatching(/third_party\/godot-cpp$/), '/core/cmake', upath.join(game, 'profile.json')]);
    expect(env.PYTHONDONTWRITEBYTECODE).toBe('1');
    expect(calls.find(([argv]) => argv[0] === 'make')[1].reads).toBeUndefined();

    // An option of godot-cpp's own can name a file nobody else knows of.
    for (const own of [{ args: [...context.args, '-DGODOTCPP_CUSTOM_API_FILE=api.json'] }, { toolchain: { cmake: { GODOTCPP_BUILD_PROFILE: 'manual.json' } } }]) {
        calls.length = 0;
        spec.build({ ...context, ...own });
        expect(calls.find(([argv]) => argv[0] === 'cmake')[1].reads).toBeUndefined();
    }

    fs.utimesSync(data, 1000, 1000);
    expect(build({ LEVEL: '1' })).toBe(1000000);
    expect(build({ LEVEL: '2' })).toBeGreaterThan(1000000);
});

const hasCMake = spawnSync('cmake', ['--version']).status === 0;
test.runIf(hasCMake)('keeps the time of a trimmed API that is the one before, so that godot-cpp is not compiled again', () => {
    const [api, generator, interfaces, configured] = ['extension_api.json', 'binding_generator.py', 'gdextension_interface.json', 'configure.cmake'].map((name) => upath.join(root, name));
    writeFiles(root, { 'configure.cmake': `include("${upath.resolve(import.meta.dirname, '../../../extensions/godot/cpp/keep-api.cmake')}")
        set_api_aside("\${api}")
        if(EXISTS "\${api}.new")
            file(RENAME "\${api}.new" "\${api}")
        endif()
        keep_api("\${api}" "\${generator}" "\${options}")` });
    const configure = (seconds, { content = 'one', by = 'generator', through = 'interface', options = 'single', hasProfile = true } = {}) => {
        writeFiles(root, { 'binding_generator.py': by, 'gdextension_interface.json': through, ...(hasProfile ? { 'extension_api.json.new': content } : {}) });
        if (hasProfile) fs.utimesSync(`${api}.new`, seconds, seconds);
        execFileSync('cmake', [`-Dapi=${api}`, `-Dgenerator=${generator};${interfaces}`, `-Doptions=${options}`, '-P', configured]);
        if (!hasProfile) return expect(fs.existsSync(api)).toBe(false);
        expect(fs.readFileSync(api, 'utf8')).toBe(content);
        return fs.statSync(api).mtimeMs / 1000;
    };
    expect(configure(1000.25)).toBe(1000.25);
    expect(configure(1000.5)).toBe(1000.25);
    expect(configure(2000)).toBe(1000.25);
    // Each of these makes other files, and so does what comes back after it.
    for (const [at, change] of [{ content: 'two' }, { by: 'an update' }, { through: 'an update' }, { options: 'double' }].entries()) {
        const seconds = 3000 + 1000 * at;
        expect(configure(seconds, change)).toBe(seconds);
        expect(configure(seconds + 100, change)).toBe(seconds);
        expect(configure(seconds + 200)).toBe(seconds + 200);
        expect(configure(seconds + 300)).toBe(seconds + 200);
    }
    configure(8000, { hasProfile: false });
    expect(configure(9000)).toBe(9000);
    expect(configure(9100)).toBe(9000);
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

// The COFF and ELF fields identifying a DLL and a shared object.
function desktopBytes(platform, arch, library = true) {
    const bytes = Buffer.alloc(128);
    if (platform === 'windows') {
        bytes.write('MZ');
        bytes.writeUInt32LE(64, 60);
        bytes.write('PE\0\0', 64);
        bytes.writeUInt16LE(arch === 'x64' ? 0x8664 : 0xaa64, 68);
        bytes.writeUInt16LE(library ? 0x2002 : 2, 86);
    } else {
        bytes.write(arch === 'arm' ? '\x7fELF\x01\x01' : '\x7fELF\x02\x01');
        bytes.writeUInt16LE(library ? 3 : 2, 16);
        bytes.writeUInt16LE({ x64: 62, arm64: 183, arm: 40 }[arch], 18);
    }
    return bytes;
}

function desktopTarget(platform, arch, buildType) {
    const work = upath.join(root, 'outputs', platform, buildType, arch);
    const file = platform === 'windows' ? 'libcrossbind.dll' : 'libcrossbind.so';
    fs.mkdirSync(work, { recursive: true });
    fs.writeFileSync(upath.join(work, file), desktopBytes(platform, arch));
    return { platform, arch, buildType, work, files: { [file]: {} } };
}

test.each([['linux', 'Linux'], ['windows', 'Windows Desktop']])('doctor and build explain how to match the %s preset CPU', (platform, display) => {
    writeFiles(game, { 'export_presets.cfg': presetText(0, 'PC', '', display) + presetText(1, 'ARM', 'binary_format/architecture="arm64"', display) });
    const project = { root: game, name: 'probe' };
    const presets = { [platform]: 'ARM' };
    const extension = godot({ presets });
    const config = { platforms: [platform], output: 'godot', extensions: [extension] };
    const facts = args => extension.outputs.godot.product.facts({ platform, project, targets: selectJobs(config, args) });
    const doctor = options => extension.doctor({ project, config: { ...config, ...options } });
    const hint = /ARM.*binary_format\/architecture.*arm64.*-a arm64.*arch: 'arm64'/;
    expect(facts).toThrow(hint);
    expect(doctor()).toContainEqual({ fail: expect.stringMatching(hint) });
    expect(facts({ arch: ['arm64'] }).executable).toBe(platform === 'windows' ? 'probe.exe' : 'probe.arm64');
    const clean = [{ ok: 'project.godot for Godot 4.7' }];
    expect(doctor({ arch: 'arm64' })).toEqual(clean);
    expect(doctor({ arch: ['arm64', 'x64'] })).toEqual(clean);
    expect(doctor({ arch: ({ platform: target, output, threading, buildType }) =>
        target === platform && output === 'godot' && threading === 'mt' && buildType === 'release' ? 'arm64' : undefined })).toEqual(clean);
    expect(doctor({ arch: () => undefined })).toContainEqual({ fail: expect.stringMatching(hint) });
    expect(doctor({ output: 'node-addon' })).toEqual(clean);
    expect(godot({ addonOnly: true, presets }).doctor({ project, config })).toEqual(clean);
    const x64 = godot({ presets: { [platform]: 'PC' } });
    expect(x64.doctor({ project, config })).toEqual(clean);
    expect(x64.doctor({ project, config: { ...config, arch: 'arm64' } })).toContainEqual({ fail: expect.stringMatching(/x86_64.*-a x64/) });
    writeFiles(game, { 'export_presets.cfg': presetText(0, 'ARM', 'binary_format/architecture="arm32"', display) });
    expect(doctor()).toContainEqual({ fail: expect.stringMatching(/arm32.*Choose x86_64 or arm64/) });
});

test('doctor checks mobile tools and export settings only for requested Godot platforms', () => {
    const { doctor } = godot({ androidBundle: true });
    const context = { project: { root: game }, config: { platforms: ['macos'] } };
    writeFiles(game, { 'export_presets.cfg': presetText(0, 'Phone', '', 'iOS') + presetText(1, 'Robot', '', 'Android') });
    vi.stubEnv('ANDROID_HOME', upath.join(root, 'missing-sdk'));
    try {
        expect(doctor(context)).toEqual([{ ok: 'project.godot for Godot 4.7' }]);
        const checks = doctor({ ...context, config: { platforms: ['ios', 'android'] } });
        expect(checks).toEqual(expect.arrayContaining([
            { fail: expect.stringContaining('application/export_project_only') },
            { fail: expect.stringContaining('Android SDK Build Tools') },
        ]));
    } finally {
        vi.unstubAllEnvs();
    }
});

test('Godot keeps Android ABI flags and iOS archive generation local to its own build', () => {
    const calls = [];
    const run = argv => {
        calls.push(argv);
        return argv[0] === 'python3' ? 'Python 3.11.0' : '';
    };
    const options = {
        buildType: 'debug', data: {}, env: {}, project: { root: game }, work: root, run, source: '/core/cmake',
        args: ['-DBUILD_TYPE=SHARED'], toolchain: { cmakeBuild: true, cmake: { CMAKE_OSX_ARCHITECTURES: 'arm64' } },
    };
    for (const arch of ['device', 'simulator']) {
        calls.length = 0;
        expect(extensionOutput().build({ ...options, platform: 'ios', arch })).toEqual({ 'libcrossbind.a': {} });
        expect(calls[1]).toEqual(expect.arrayContaining(['-DBUILD_TYPE=STATIC', '-DGODOTCPP_USE_HOT_RELOAD=OFF']));
        expect(calls[1].includes('-DCMAKE_OSX_ARCHITECTURES=arm64;x86_64')).toBe(arch === 'simulator');
        expect(calls[2]).not.toContain('install');
    }
    expect(options.toolchain.cmakeBuild).toBe(true);
    calls.length = 0;
    const toolchain = { cmake: { ANDROID_PLATFORM: 'android-33', ANDROID_STL: 'c++_shared' } };
    expect(extensionOutput().build({ ...options, platform: 'android', arch: 'arm64', toolchain })).toEqual({ 'libcrossbind.so': {} });
    expect(calls[1]).not.toContain('-DANDROID_PLATFORM=android-24');
    calls.length = 0;
    const bundle = godot({ androidBundle: true }).outputs.godot;
    expect(bundle.build({ ...options, platform: 'android', arch: 'arm64', toolchain })).toEqual({ 'libcrossbind.so': {} });
    expect(calls[1].indexOf('-DANDROID_PLATFORM=android-24')).toBeGreaterThan(calls[1].indexOf('-DANDROID_PLATFORM=android-33'));
    expect(calls[1].indexOf('-DANDROID_STL=c++_static')).toBeGreaterThan(calls[1].indexOf('-DANDROID_STL=c++_shared'));
    expect(toolchain.cmake.ANDROID_PLATFORM).toBe('android-33');
});

test('groups the two iOS SDKs without merging Android CPUs or reusing a stale simulator slice', () => {
    const android = ['arm64', 'x64'].map(arch => desktopTarget('android', arch, 'release'));
    const ios = ['device', 'simulator'].map(arch => {
        const work = upath.join(root, arch);
        writeFiles(work, { 'libcrossbind.a': arch });
        return { platform: 'ios', buildType: 'release', arch, work, files: { 'libcrossbind.a': {} } };
    });
    const work = upath.join(root, 'folder');
    fs.mkdirSync(work);
    const bundle = 'libcrossbind.ios.release.xcframework';
    function run(argv) {
        expect(argv.slice(0, 2)).toEqual(['xcodebuild', '-create-xcframework']);
        expect(upath.toUnix(argv.at(-1))).toBe(upath.join(work, bundle));
        for (let i = 2; i < argv.length - 2; i += 2) {
            expect(argv[i]).toBe('-library');
            const sdk = fs.readFileSync(argv[i + 1], 'utf8');
            writeFiles(argv.at(-1), { [sdk + '/libcrossbind.a']: sdk, 'Info.plist': 'info' });
        }
    }
    const options = { work, targets: [...android, ...ios], run, godot: '4.6', data: {} };
    expect(Object.values(folderFiles(options))).toContain('bin/' + bundle);
    expect(parseConfig(fs.readFileSync(upath.join(work, 'crossbind.gdextension'), 'utf8')).libraries).toEqual({
        'ios.release': 'res://addons/crossbind/bin/' + bundle,
        'android.release.arm64': 'res://addons/crossbind/bin/libcrossbind.android.release.arm64.so',
        'android.release.x86_64': 'res://addons/crossbind/bin/libcrossbind.android.release.x86_64.so',
    });
    const slice = upath.join(work, bundle, 'simulator/libcrossbind.a');
    expect(fs.existsSync(slice)).toBe(true);
    folderFiles({ ...options, targets: [ios[0]] });
    expect(fs.existsSync(slice)).toBe(false);
    expect(() => folderFiles({ ...options, run() {} })).toThrow('xcodebuild did not create');
    expect(() => libraries({ work, targets: [{ ...android[0], arch: 'x64' }], run })).toThrow('expected a android x64 library');
});

test('keeps each Windows and Linux library beside the universal Mac libraries across partial rebuilds', () => {
    const work = upath.join(root, 'folder');
    fs.mkdirSync(work);
    const windows = desktopTarget('windows', 'x64', 'release');
    const linux = desktopTarget('linux', 'x64', 'release');
    const targets = [...builtTargets(), windows, linux, desktopTarget('linux', 'arm64', 'release'),
        desktopTarget('windows', 'arm64', 'release'), desktopTarget('windows', 'x64', 'debug')];
    const run = (args) => {
        expect(args[0]).toBe('lipo');
        expect(args.slice(2, -2).every(file => file.endsWith('.dylib'))).toBe(true);
        lipo(args);
    };
    const options = { work, targets, run, godot: '4.6', data: {}, host: 'macos' };
    const files = folderFiles(options);
    const names = ['windows.release.x86_64.dll', 'linux.release.x86_64.so', 'linux.release.arm64.so', 'windows.release.arm64.dll', 'windows.debug.x86_64.dll'];
    const descriptor = () => parseConfig(fs.readFileSync(upath.join(work, 'crossbind.gdextension'), 'utf8')).libraries;
    const listed = descriptor();
    expect(Object.keys(listed)).toHaveLength(7);
    for (const name of names) {
        expect(Object.values(files)).toContain(`bin/libcrossbind.${name}`);
        expect(listed[name.slice(0, name.lastIndexOf('.'))]).toBe(`res://addons/crossbind/bin/libcrossbind.${name}`);
    }
    expect(libraries({ work, targets: [targets.at(-1)], host: 'windows' })[0].name).toMatch(/^libcrossbind\.windows\.debug\.x86_64\.[0-9a-f]{16}\.dll$/);
    linux.files = [];
    expect(Object.values(folderFiles(options))).not.toContain('bin/libcrossbind.linux.release.x86_64.so');
    expect(descriptor()).toEqual(listed);
    for (const target of targets.filter(one => one.platform === 'macos')) target.files = [];
    folderFiles(options);
    expect(descriptor()).not.toHaveProperty(['macos.debug']);
    expect(descriptor()['windows.release.x86_64']).toBe(listed['windows.release.x86_64']);
});

test('refuses to label an unsupported CPU, a wrong machine or a broken file as a Godot library', () => {
    const check = (target) => libraries({ targets: [target], work: root });
    for (const platform of ['windows', 'linux']) {
        const target = desktopTarget(platform, 'x64', 'release');
        expect(() => libraries({ targets: [target, target], work: root })).toThrow('duplicate Godot library');
        expect(() => check({ ...target, arch: 'other' })).toThrow('other');
        expect(() => check({ ...target, arch: 'arm64' })).toThrow(`${platform} arm64`);
        fs.writeFileSync(upath.join(target.work, Object.keys(target.files)[0]), desktopBytes(platform, 'x64', false));
        expect(() => check(target)).toThrow(`${platform} x64`);
        writeFiles(target.work, { [Object.keys(target.files)[0]]: 'broken' });
        expect(() => check(target)).toThrow(`${platform} x64`);
    }
});

test('rejects a preset for a different machine before compiling and keeps Apple options out of desktop facts', () => {
    const options = { platform: 'linux', project: { root: game, name: 'spike' }, targets: [{ arch: 'x64' }] };
    const facts = () => extensionOutput().product.facts(options);
    writeFiles(game, { 'export_presets.cfg': presetText(0, 'PC', 'binary_format/architecture="arm64"', 'Linux') });
    expect(facts).toThrow('binary_format/architecture');
    writeFiles(game, { 'export_presets.cfg': presetText(0, 'PC', '', 'Linux') });
    expect(facts()).toMatchObject({ name: 'Crossbind "Spike"', version: '1.2.3', executable: 'spike.x86_64' });
    expect(facts()).not.toHaveProperty('team');
    expect(facts()).not.toHaveProperty('minimumSystem');
    expect(() => extensionOutput().product.facts({ ...options, project: { root: game, name: '../other' } })).toThrow('invalid Godot executable name');
});

test.each([['linux', 'Linux'], ['windows', 'Windows Desktop']])('the %s preset picks one native build when both architectures are requested', (platform, display) => {
    const output = extensionOutput();
    const options = { platform, project: { root: game, name: 'spike' }, targets: [{ arch: 'arm64' }, { arch: 'x64' }], args: [] };
    writeFiles(game, { 'export_presets.cfg': presetText(0, 'PC', '', display) });
    expect(output.inputs(options)).toContain(`${game}/export_presets.cfg`);
    expect(output.product.facts(options).executable).toBe(platform === 'windows' ? 'spike.exe' : 'spike.x86_64');
    expect(output.build({ ...options, arch: 'arm64' })).toEqual([]);
    expect(() => output.product.facts({ ...options, targets: [{ arch: 'arm64' }] })).toThrow('binary_format/architecture');
    writeFiles(game, { 'export_presets.cfg': presetText(0, 'PC', 'binary_format/architecture="arm64"', display) });
    expect(output.build({ ...options, arch: 'x64' })).toEqual([]);
    const run = vi.fn(([program]) => {
        if (program === 'python3') throw new Error('python3 missing');
        if (program === 'python') return 'Python 3.12.0\r\n';
    });
    const native = { work: root, source: '/core/cmake', toolchain: { cmake: {} }, data: {}, env: {}, buildType: 'release', run };
    expect(output.build({ ...options, ...native, arch: 'arm64' })).toEqual({ [platform === 'windows' ? 'libcrossbind.dll' : 'libcrossbind.so']: {} });
    expect(run.mock.calls.map(([[command]]) => command)).toEqual(['python3', 'python', 'cmake', 'make']);
});

test('a Linux ARM64 debug export keeps the x64 editor library when both machines are offered', () => {
    writeFiles(game, { 'export_presets.cfg': presetText(0, 'PC', 'binary_format/architecture="arm64"', 'Linux') });
    const targets = ['x64', 'arm64'].map(arch => desktopTarget('linux', arch, 'debug'));
    const editor = targets[0];
    const output = godotOutput({}, { platform: 'linux', arch: 'x64' });
    const project = { root: game, name: 'spike' };
    const run = argv => {
        if (argv[0] === 'python3') return 'Python 3.11.0';
        if (argv[0] === 'make') fs.writeFileSync(upath.join(editor.work, 'libcrossbind.so'), desktopBytes('linux', 'x64'));
    };
    editor.files = output.build({ ...editor, targets, project, run, args: [], data: {}, env: {}, source: '/core/cmake', toolchain: { cmake: {} } });
    const work = upath.join(root, 'folder');
    fs.mkdirSync(work);
    output.into.files({ project, work, targets, host: 'linux', data: {} });
    const { libraries } = parseConfig(fs.readFileSync(upath.join(work, 'crossbind.gdextension'), 'utf8'));
    expect(libraries['linux.debug.arm64']).toMatch(/\.arm64\.[0-9a-f]{16}\.so$/);
    expect(libraries['linux.debug.x86_64']).toMatch(/\.x86_64\.[0-9a-f]{16}\.so$/);
});

test.skipIf(isWindows).each([
    ['linux', 'x64', 'Linux', 'linux_release.x86_64', 'spike.linux-x64', 'spike.x86_64', 'so'],
    ['linux', 'arm64', 'Linux', 'linux_release.arm64', 'spike.linux-arm64', 'spike.arm64', 'so'],
    ['windows', 'x64', 'Windows Desktop', 'windows_release_x86_64.exe', 'spike.win32-x64', 'spike.exe', 'dll'],
    ['windows', 'arm64', 'Windows Desktop', 'windows_release_arm64.exe', 'spike.win32-arm64', 'spike.exe', 'dll'],
])('exports %s %s to an app folder with the executable, PCK and matching extension', (platform, arch, display, template, name, executable, ending) => {
    const program = fakeGodot();
    const target = desktopTarget(platform, arch, 'release');
    const other = arch === 'x64' ? 'arm64' : 'x64';
    const cpu = arch === 'x64' ? 'x86_64' : 'arm64';
    const library = `libcrossbind.${platform}.release.${cpu}.${ending}`;
    writeFiles(root, { [`tools/editor_data/export_templates/4.7.2.stable/${template}`]: 'template' });
    writeFiles(game, {
        'export_presets.cfg': presetText(0, 'PC', `binary_format/architecture="${cpu}"`, display),
        'addons/crossbind/bin/crossbind.gdextension': gdextension({ api: '4.7', targets: [target] }),
    });
    const from = upath.join(game, 'addons/crossbind/bin', library);
    fs.writeFileSync(from, desktopBytes(platform, arch));
    const calls = [];
    const context = contextOf(program, calls, { platform, targets: [{ arch: other, files: [] }, target] });
    context.product = extensionOutput().product.facts(context);
    expect(context.product.executable).toBe(executable);
    const app = upath.join(context.work, 'export', name);
    let missing = 'pck';
    context.run = (argv, options) => {
        if (!argv.includes('--export-release')) return fakeRun(calls)(argv, options);
        expect(argv.slice(-2).map(upath.toUnix)).toEqual(['PC', upath.join(app, executable)]);
        expect(options.env.CROSSBIND_GODOT_OVERRIDES).toBe('{}');
        fs.writeFileSync(argv.at(-1), desktopBytes(platform, missing === 'arch' ? other : arch, false));
        if (missing !== 'pck') writeFiles(app, { 'spike.pck': 'PCK' });
        if (missing !== 'library') fs.copyFileSync(from, upath.join(app, library));
    };
    const assemble = () => extensionOutput().assemble(context);
    expect(() => extensionOutput().assemble({ ...context, data: { '/input': 'table.csv' } })).toThrow('enable crossbind');
    expect(assemble).toThrow('spike.pck');
    missing = 'library';
    expect(assemble).toThrow(library);
    missing = 'arch';
    expect(assemble).toThrow(`${platform} ${arch}`);
    missing = null;
    expect(Object.values(assemble())).toEqual([{ name, form: 'app', arch }]);
    expect(fs.readdirSync(app).sort()).toEqual([executable, 'spike.pck', library].sort());
    if (platform === 'linux') expect(fs.statSync(upath.join(app, executable)).mode & 0o111).toBe(0o111);
    calls.length = 0;
    assemble();
    expect(calls.map(({ argv }) => argv[0])).toEqual(['--version']);
    if (platform === 'linux') {
        fs.chmodSync(upath.join(app, executable), 0o644);
        assemble();
        expect(fs.statSync(upath.join(app, executable)).mode & 0o111).toBe(0o111);
    }
    writeFiles(game, { 'export_presets.cfg': presetText(0, 'PC', `binary_format/architecture="${cpu}"\nbinary_format/embed_pck=true`, display) });
    missing = 'pck';
    assemble();
    expect(fs.readdirSync(app).sort()).toEqual([executable, library].sort());
});

test('offers an arm64 APK and a bundle, reads Android facts from the selected preset and rejects unsupported options and ABIs', () => {
    const outputs = outputsOf([godot({ presets: { android: 'Quest' } })]);
    const target = { output: 'godot', platform: 'android', arch: 'arm64' };
    expect(outputFor(outputs, { ...target, arch: 'x64' })).toBeUndefined();
    const spec = outputFor(outputs, target);
    expect(spec.forms.android).toEqual(['aab', 'apk']);
    expect(spec.image(target)).toBeUndefined();
    const facts = (options, asked) => {
        writeFiles(game, { 'export_presets.cfg': presetText(0, 'Pico', '', 'Android') + presetText(1, 'Quest', options, 'Android') });
        return spec.product.facts({ project: { root: game, name: 'spike' }, platform: 'android', buildType: 'debug', targets: [target], settings: {}, ...asked });
    };
    expect(facts('')).toMatchObject({ id: 'com.example.crossbindspike', name: 'Crossbind "Spike"', version: '1.2.3', number: 1, isSigned: true });
    expect(facts('package/unique_name="dev.crossbind.game"\nversion/code=5\nversion/name="1.4"\npackage/signed=false', { number: 9 }))
        .toMatchObject({ id: 'dev.crossbind.game', version: '1.4', number: 9, isSigned: false });
    for (const abi of ['arm64-v8a=false', 'x86=true', 'x86_64=true', 'armeabi-v7a=true']) {
        expect(() => facts('architectures/' + abi)).toThrow('select only arm64-v8a');
    }
    expect(() => facts('architectures/armeabi-v7a=true')).toThrow("arch: ['arm64', 'arm']");
    const both = { targets: [target, { ...target, arch: 'arm' }] };
    expect(outputFor(outputs, { ...target, arch: 'arm' })).toBeDefined();
    expect(facts('architectures/armeabi-v7a=true', both).id).toBe('com.example.crossbindspike');
    expect(() => facts('', both)).toThrow('select only arm64-v8a and armeabi-v7a');
    expect(() => facts('apk_expansion/enable=true')).toThrow('without APK expansion');
    expect(() => facts('gradle_build/export_format=1')).toThrow('Use Gradle Build');
    expect(() => facts('gradle_build/export_format=2')).toThrow('Export APK or Export AAB');
    expect(() => facts('', { forms: ['aab'] })).toThrow('Use Gradle Build');
    expect(facts('gradle_build/use_gradle_build=true', { forms: ['aab'] }).isSigned).toBe(true);
    expect(facts('gradle_build/use_gradle_build=true', { needs: { targetSystem: '34' } }).targetSystem).toBe('34');
    expect(facts('gradle_build/target_sdk="34"').targetSystem).toBeUndefined();
});

test('takes the format a store asks for over the preset\'s, and signs for it', () => {
    const over = (options, asked) => {
        const preset = { name: 'Quest', options };
        return [formOf({ preset, ...asked }), androidExport({ preset, archs: ['arm64'], ...asked })];
    };
    const gradle = { 'gradle_build/use_gradle_build': true };
    const bundled = { ...gradle, 'gradle_build/export_format': 1 };
    expect(over({})).toEqual(['apk', {}]);
    expect(over(bundled)).toEqual(['aab', {}]);
    expect(over(bundled, { forms: ['apk'] })).toEqual(['apk', { 'gradle_build/export_format': 0 }]);
    expect(over({ ...gradle, 'package/signed': false }, { forms: ['aab'], number: 7, needs: { isSigned: true } }))
        .toEqual(['aab', { 'version/code': 7, 'gradle_build/export_format': 1, 'package/signed': true }]);
    // Only a Gradle build takes another level than its template's.
    const needs = { targetSystem: '34' };
    expect(over(gradle, { needs })).toEqual(['apk', { 'gradle_build/target_sdk': '34' }]);
    expect(over({ ...gradle, 'gradle_build/target_sdk': '34' }, { needs })).toEqual(['apk', {}]);
    expect(over({}, { needs })).toEqual(['apk', {}]);
});

test("a release is signed with Godot's own key, else with crossbind's upload key", () => {
    writeFiles(game, { 'export_presets.cfg': presetText(0, 'Quest', '', 'Android') });
    const settings = { ANDROID_KEYSTORE: '/keys/upload.p12', ANDROID_KEY_ALIAS: 'upload', ANDROID_KEYSTORE_PASSWORD: 'secret' };
    const signed = (given = settings, buildType = 'release') => {
        const context = { project: projectOf(game), preset: presetFor(game, 'android'), settings: given, buildType };
        return { ...androidSigner(context), isSigned: androidFacts({ ...context, name: 'spike', archs: ['arm64'] }).isSigned };
    };
    expect(signed()).toEqual({
        env: { GODOT_ANDROID_KEYSTORE_RELEASE_PATH: '/keys/upload.p12', GODOT_ANDROID_KEYSTORE_RELEASE_USER: 'upload' },
        secrets: { GODOT_ANDROID_KEYSTORE_RELEASE_PASSWORD: 'secret' }, isSigned: true,
    });
    expect(signed({})).toEqual({ isSigned: false });
    expect(signed({ ANDROID_KEYSTORE: '/keys/upload.p12' })).toEqual({ isSigned: false });
    expect(signed({}, 'debug')).toEqual({ isSigned: true });
    expect(() => signed({ ...settings, ANDROID_KEY_PASSWORD: 'another' })).toThrow('one password');

    writeFiles(game, { '.godot/export_credentials.cfg': '[preset.0]\n\nscript_encryption_key=""\n\n[preset.0.options]\n\nkeystore/release="/own.jks"\n' });
    expect(signed()).toEqual({ isSigned: true });
    fs.rmSync(upath.join(game, '.godot'), { recursive: true });
    vi.stubEnv('GODOT_ANDROID_KEYSTORE_RELEASE_PATH', '/ci.jks');
    try {
        expect(signed()).toEqual({ isSigned: true });
    } finally {
        vi.unstubAllEnvs();
    }
});

test('a terminal is asked for the upload key a store needs', async () => {
    const { ask, setIn } = outputFor(outputsOf([godot()]), { output: 'godot', platform: 'android', arch: 'arm64' }).product;
    const terminal = { askYesNo: vi.fn(async () => false) };
    expect(await ask.isSigned({ platform: 'android', terminal, settings: {} })).toEqual({});
    expect(terminal.askYesNo).toHaveBeenCalledOnce();
    expect(await ask.isSigned({ platform: 'macos', terminal, settings: {} })).toEqual({});
    expect(terminal.askYesNo).toHaveBeenCalledOnce();
    expect(setIn({ platform: 'android' }).isSigned).toContain('crossbind key create android');
    expect(godot().extensions.map(({ name }) => name)).toEqual(['android-key']);
});

test.skipIf(isWindows)('exports an Android GDExtension inside a single APK, inspecting its ABI and files even on signed rebuilds', () => {
    const program = fakeGodot();
    const target = desktopTarget('android', 'arm64', 'debug');
    const library = 'libcrossbind.android.debug.arm64.so';
    expect(libraries({ targets: [target] })[0].name).toBe(library);
    const options = 'gradle_build/use_gradle_build=true\ngradle_build/gradle_build_directory="res://headset"';
    writeFiles(game, {
        'export_presets.cfg': presetText(0, 'Quest', options, 'Android'),
        'addons/crossbind/plugin.cfg': '[plugin]\n',
        'addons/crossbind/bin/crossbind.gdextension': gdextension({ api: '4.7', targets: [target] }),
    });
    fs.writeFileSync(upath.join(game, 'addons/crossbind/bin', library), desktopBytes('android', 'arm64'));
    const calls = [];
    const context = contextOf(program, calls, { platform: 'android', targets: [target], buildType: 'debug', number: 7 });
    const name = 'spike.android-arm64.debug.apk';
    const apk = upath.join(context.work, 'export', name);
    const entries = ['AndroidManifest.xml', 'lib/arm64-v8a/libgodot_android.so', `lib/arm64-v8a/${library}`, 'lib/arm64-v8a/libopenxr_loader.so'];
    context.given = { 'godot:export': [{ name: 'xr', value: () => ({ 'xr_features/xr_mode': 1 }) }] };
    let missing;
    let install = false;
    context.run = (argv, opts) => {
        if (argv[0] === 'unzip') {
            expect(upath.toUnix(argv[2])).toBe(apk);
            return entries.filter((file) => file !== missing).join('\r\n');
        }
        if (!argv.includes('--export-debug')) return fakeRun(calls)(argv, opts);
        expect(argv.slice(-2).map(upath.toUnix)).toEqual(['Quest', apk]);
        expect(argv.includes('--install-android-build-template')).toBe(install);
        expect(JSON.parse(opts.env.CROSSBIND_GODOT_OVERRIDES)).toEqual({ 'version/code': 7, 'xr_features/xr_mode': 1 });
        if (missing !== 'apk') fs.writeFileSync(apk, 'apk');
    };
    const assemble = () => extensionOutput().assemble(context);
    expect(assemble).toThrow('headset/build/build.gradle');
    writeFiles(game, { 'headset/build/build.gradle': '' });
    expect(Object.values(assemble())).toEqual([{ name, form: 'apk', arch: 'arm64' }]);
    for (missing of entries) expect(assemble).toThrow(missing);
    missing = 'apk';
    expect(assemble).toThrow('exported no APK');
    missing = undefined;
    writeFiles(game, { 'export_presets.cfg': presetText(0, 'Quest', '', 'Android') });
    expect(assemble).toThrow('android_debug.apk');
    writeFiles(root, { 'tools/editor_data/export_templates/4.7.2.stable/android_debug.apk': 'template' });
    expect(Object.values(assemble())[0].name).toBe(name);
    writeFiles(game, { 'export_presets.cfg': presetText(0, 'Quest', 'gradle_build/use_gradle_build=true', 'Android') });
    expect(assemble).toThrow('android_source.zip');
    writeFiles(root, { 'tools/editor_data/export_templates/4.7.2.stable/android_source.zip': 'gradle' });
    install = true;
    expect(Object.values(assemble())[0].name).toBe(name);
    writeFiles(game, { 'android/build/keep.txt': 'user' });
    expect(assemble).toThrow('android/build/build.gradle');
    expect(fs.readFileSync(upath.join(game, 'android/build/keep.txt'), 'utf8')).toBe('user');
    install = false;
    writeFiles(game, { 'android/build/build.gradle': 'installed' });
    expect(Object.values(assemble())[0].name).toBe(name);
    fs.writeFileSync(upath.join(target.work, 'libcrossbind.so'), desktopBytes('android', 'x64'));
    expect(() => libraries({ targets: [target] })).toThrow('android arm64 library');
});

test.skipIf(isWindows)('a TV game is one package for both processors, checked for the engine and the library of each', () => {
    const program = fakeGodot();
    const targets = ['arm64', 'arm'].map(arch => desktopTarget('android', arch, 'debug'));
    const names = ['libcrossbind.android.debug.arm64.so', 'libcrossbind.android.debug.arm32.so'];
    writeFiles(game, {
        'export_presets.cfg': presetText(0, 'TV', 'gradle_build/use_gradle_build=true\narchitectures/armeabi-v7a=true', 'Android'),
        'android/build/build.gradle': 'installed',
        'addons/crossbind/bin/crossbind.gdextension': gdextension({ api: '4.7', targets }),
    });
    targets.forEach(({ arch }, at) => fs.writeFileSync(upath.join(game, 'addons/crossbind/bin', names[at]), desktopBytes('android', arch)));
    const calls = [];
    const context = contextOf(program, calls, { platform: 'android', targets, buildType: 'debug' });
    const entries = ['AndroidManifest.xml', ...['arm64-v8a', 'armeabi-v7a'].flatMap((abi, at) => [`lib/${abi}/libgodot_android.so`, `lib/${abi}/${names[at]}`])];
    let missing;
    context.run = (argv, opts) => {
        if (argv[0] === 'unzip') return entries.filter((file) => file !== missing).join('\n');
        if (!argv.includes('--export-debug')) return fakeRun(calls)(argv, opts);
        fs.writeFileSync(argv.at(-1), 'apk');
    };
    const assemble = () => extensionOutput().assemble(context);
    expect(Object.values(assemble())).toEqual([{ name: 'spike.android.debug.apk', form: 'apk' }]);
    for (missing of entries) expect(assemble).toThrow(missing);
});

test.skipIf(isWindows)('exports the bundle a store asks for, signed with the upload key, and inspects it', () => {
    const program = fakeGodot();
    const target = desktopTarget('android', 'arm64', 'release');
    const library = 'libcrossbind.android.release.arm64.so';
    writeFiles(game, {
        'export_presets.cfg': presetText(0, 'Quest', 'gradle_build/use_gradle_build=true', 'Android'),
        'android/build/build.gradle': 'installed',
        'addons/crossbind/plugin.cfg': '[plugin]\n',
        'addons/crossbind/bin/crossbind.gdextension': gdextension({ api: '4.7', targets: [target] }),
    });
    fs.writeFileSync(upath.join(game, 'addons/crossbind/bin', library), desktopBytes('android', 'arm64'));
    const calls = [];
    const settings = { GODOT: program, ANDROID_KEYSTORE: '/keys/upload.p12', ANDROID_KEY_ALIAS: 'upload', ANDROID_KEYSTORE_PASSWORD: 'secret' };
    const context = contextOf(program, calls, { platform: 'android', targets: [target], number: 7, forms: ['aab'], needs: { isSigned: true }, settings });
    const name = 'spike.android-arm64.aab';
    const bundle = upath.join(context.work, 'export', name);
    const entries = ['base/manifest/AndroidManifest.xml', 'base/lib/arm64-v8a/libgodot_android.so', `base/lib/arm64-v8a/${library}`];
    let missing;
    let exported;
    context.run = (argv, opts) => {
        if (argv[0] === 'unzip') {
            expect(upath.toUnix(argv[2])).toBe(bundle);
            return entries.filter((file) => file !== missing).join('\n');
        }
        if (!argv.includes('--export-release')) return fakeRun(calls)(argv, opts);
        exported = { argv, ...opts };
        fs.writeFileSync(bundle, 'aab');
    };
    const assemble = () => extensionOutput().assemble(context);
    expect(Object.values(assemble())).toEqual([{ name, form: 'aab', arch: 'arm64' }]);
    expect(upath.toUnix(exported.argv.at(-1))).toBe(bundle);
    expect(exported.argv.join(' ')).not.toContain('secret');
    expect(exported.env.GODOT_ANDROID_KEYSTORE_RELEASE_PATH).toBe('/keys/upload.p12');
    expect(exported.secrets).toEqual({ GODOT_ANDROID_KEYSTORE_RELEASE_PASSWORD: 'secret' });
    expect(JSON.parse(exported.env.CROSSBIND_GODOT_OVERRIDES)).toEqual({ 'version/code': 7, 'gradle_build/export_format': 1 });
    for (missing of entries) expect(assemble).toThrow(`exported an AAB without ${missing}`);
});

test.skipIf(isWindows)('passes godot:export overrides to the plugin, caches them and rejects conflicts', () => {
    const calls = [];
    let mode = 1;
    const contributor = { name: 'xr', gives: { 'godot:export': ({ platform, buildType, preset, config, project }) => {
        expect([project.root, config.application['config/name'], platform, buildType, preset.name])
            .toEqual([game, 'Crossbind "Spike"', 'macos', 'release', 'macOS']);
        return { 'xr_features/xr_mode': mode };
    } } };
    const spec = outputFor(outputsOf([godot(), contributor]), { output: 'godot', platform: 'macos', arch: 'arm64' });
    const context = contextOf(fakeGodot(), calls, { given: spec.given });
    const assemble = () => spec.assemble(context);
    expect(assemble).toThrow('enable crossbind');
    writeFiles(game, { 'addons/crossbind/plugin.cfg': '[plugin]\n' });
    assemble();
    expect(JSON.parse(calls.at(-1).env.CROSSBIND_GODOT_OVERRIDES)).toEqual({ 'xr_features/xr_mode': 1 });
    calls.length = 0;
    assemble();
    expect(calls.map(({ argv }) => argv[0])).toEqual(['--version']);
    mode = 0;
    assemble();
    expect(JSON.parse(calls.at(-1).env.CROSSBIND_GODOT_OVERRIDES)).toEqual({ 'xr_features/xr_mode': 0 });
    context.given['godot:export'].push({ name: 'other', value: () => ({ 'xr_features/xr_mode': 1 }) });
    expect(assemble).toThrow('other conflicts with another override');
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
