import fs from 'node:fs';
import { execFileSync } from 'node:child_process';
import upath from 'upath';
import { afterEach, beforeEach, expect, test, vi } from 'vitest';
import godot from '../../../extensions/godot/index.js';
import openxr from '../../../extensions/openxr/index.js';
import { gdextension, libraryNameOf } from '../../../extensions/godot/src/folder.js';
import { pythonFor } from '../../../extensions/godot/src/python.js';
import { makeRoot, writeFiles } from './libraryTree.js';

const output = godot({ androidBundle: true }).outputs.godot;
const platform = 'android';
const projectText = `[application]
config/name="Example"
config/version="3.1"
config/features=PackedStringArray("4.6")
[editor_plugins]
enabled=PackedStringArray("res://addons/crossbind/plugin.cfg")
`;
const preset = `[preset.0]
platform="Android"
name="Phone"
[preset.0.options]
package/unique_name="com.example.game"
version/code=7
`;
const bin = 'addons/crossbind/bin';
const suffix = process.platform === 'win32' ? '.exe' : '';
const calls = [];
let root;
let game;
let editor;
let sdk;

beforeEach(() => {
    root = makeRoot();
    game = upath.join(root, 'game');
    sdk = upath.join(root, 'sdk');
    editor = upath.join(root, 'godot' + suffix);
    calls.length = 0;
    writeFiles(game, { 'project.godot': projectText, 'export_presets.cfg': preset, 'addons/crossbind/plugin.cfg': '' });
    writeFiles(root, {
        ['godot' + suffix]: '', _sc_: '', 'upload.p12': '', 'editor_data/export_templates/4.6.1.stable/android_debug.apk': '',
        'editor_data/export_templates/4.6.1.stable/android_release.apk': '',
    });
    fs.chmodSync(editor, 0o755);
    writeFiles(upath.join(sdk, 'build-tools/35.0.0'), { [`aapt2${suffix}`]: '', [`zipalign${suffix}`]: '', 'lib/apksigner.jar': '' });
    vi.stubEnv('ANDROID_HOME', sdk);
    vi.stubEnv('BUNDLETOOL_CLASSPATH', upath.join(root, 'bundletool.jar'));
});

afterEach(() => {
    vi.unstubAllEnvs();
    fs.rmSync(root, { recursive: true, force: true });
});

function run(argv, options = {}) {
    calls.push({ argv, options });
    if (argv[1] === '--version' && argv[0] !== editor) return 'Python 3.12.1\r\n';
    if (argv[1] === '--version') return '4.6.1.stable.official.14d19694e';
    if (argv.some(arg => arg.startsWith('--export-'))) fs.writeFileSync(argv.at(-1), 'unsigned');
    if (argv.includes('--out')) fs.writeFileSync(argv[argv.indexOf('--out') + 1], 'signed');
    if (argv.includes('build-bundle')) fs.writeFileSync(argv.find(arg => arg.startsWith('--output=')).slice(9), 'bundle');
    if (argv.includes('badging')) return "package: name='com.example.game' versionCode='12' versionName='3.1' compileSdkVersion='36'\ntargetSdkVersion:'36'\n";
    if (argv.includes('manifest')) return '<manifest package="com.example.game" android:versionCode="12" android:compileSdkVersion="36"><uses-sdk android:targetSdkVersion="36"/></manifest>';
    return '';
}

const ELF = { arm64: [2, 183], x64: [2, 62], arm: [1, 40] };

function fixture(buildType = 'debug', archs = ['arm64', 'x64']) {
    const targets = archs.map(arch => ({ platform, arch, buildType, files: { 'libcrossbind.so': {} } }));
    writeFiles(game, { [`${bin}/crossbind.gdextension`]: gdextension({ api: '4.6', targets }) });
    for (const target of targets) {
        const elf = Buffer.alloc(64);
        elf.writeUInt32BE(0x7f454c46);
        elf[4] = ELF[target.arch][0];
        elf[5] = 1;
        elf.writeUInt16LE(3, 16);
        elf.writeUInt16LE(ELF[target.arch][1], 18);
        fs.writeFileSync(upath.join(game, bin, libraryNameOf(target)), elf);
    }
    return {
        platform, buildType, project: { name: 'sample', root: game }, number: 12, targets, outDir: 'dist',
        work: upath.join(game, '.crossbind'), log: vi.fn(), warn: vi.fn(), run, settings: { GODOT: editor },
    };
}

const signed = () => ({ GODOT: editor, ANDROID_KEYSTORE: upath.join(root, 'upload.p12'), ANDROID_KEYSTORE_PASSWORD: 'secret-a', ANDROID_KEY_PASSWORD: 'secret-b' });

test('the Windows archive helper selects a compatible Python and handles CRLF version output', () => {
    const windows = { archive: true, platform: 'win32' };
    const available = vi.fn(() => 'Python 3.12.2\r\n');
    expect(pythonFor(available, windows)).toBe('python');
    expect(available).toHaveBeenCalledExactlyOnceWith(['python', '--version'], { isRead: true });
    expect(pythonFor(([cmd]) => cmd === 'python' ? 'Python 2.7' : 'Python 3.10', windows)).toBe('python3');
    expect(() => pythonFor(() => 'Python 3.7.5', windows)).toThrow(/Python 3.8 or later/);
});

test('doctor checks the requested stock preset and host even when Android is a single platform string', () => {
    const api = { project: { root: game }, config: { platforms: 'android' } };
    const bundle = godot({ androidBundle: true });
    vi.stubEnv('PATH', upath.join(root, 'no-python'));
    writeFiles(game, { 'export_presets.cfg': preset + 'gradle_build/use_gradle_build=true\n' });
    const checks = bundle.doctor(api);
    expect(checks).toEqual(expect.arrayContaining([
        { fail: expect.stringContaining('Use Gradle Build disabled') },
        { fail: expect.stringContaining('Python 3.') },
    ]));
    for (const extension of [godot(), godot({ androidBundle: true, addonOnly: true })]) {
        expect(extension.doctor(api)).toEqual([{ ok: 'project.godot for Godot 4.6' }]);
    }
    writeFiles(game, { 'export_presets.cfg': preset + 'custom_template/debug="custom.apk"\n' });
    expect(bundle.doctor(api)).not.toContainEqual({ fail: expect.stringContaining('stock APK template') });
    expect(bundle.doctor({ ...api, config: { ...api.config, buildType: ['debug', 'release'] } }))
        .toContainEqual({ fail: expect.stringContaining('stock APK template') });
});

test('a missing Python fails before the editor runs and APK expansion cannot leave game data outside the bundle', async () => {
    const context = fixture();
    const unavailable = vi.fn(() => 'Python 2.7.18');
    await expect(output.assemble({ ...context, run: unavailable })).rejects.toThrow(/Godot Android packaging needs Python/);
    expect(unavailable.mock.calls.map(([argv]) => argv[0]).sort()).toEqual(['python', 'python3']);
    writeFiles(game, { 'export_presets.cfg': preset + 'apk_expansion/enable=true\n' });
    expect(() => output.product.facts(context)).toThrow('disable APK expansion');
    await expect(output.assemble(context)).rejects.toThrow('disable APK expansion');
    expect(calls).toHaveLength(0);
});

test.skipIf(process.platform === 'win32')('doctor warns about old release templates without preventing a debug APK', () => {
    const aapt = upath.join(sdk, 'build-tools/35.0.0/aapt2');
    const probe = (file, text) => {
        fs.writeFileSync(file, '#!/bin/sh\necho "' + text + '"\n', { mode: 0o755 });
        fs.chmodSync(file, 0o755);
    };
    probe(editor, '4.6.1.stable.official.14d19694e');
    vi.stubEnv('CROSSBIND_GODOT', editor);
    const doctor = buildType => godot({ androidBundle: true }).doctor({ project: { root: game }, config: { platforms: 'android', buildType } });
    probe(aapt, "package: name='com.godot.game' compileSdkVersion='35'\ntargetSdkVersion:'35'");
    expect(doctor('release')).toContainEqual({ warn: expect.stringContaining('API 36') });
    expect(doctor('debug').some(line => line.warn || line.fail)).toBe(false);
    probe(aapt, "package: name='com.godot.game' compileSdkVersion='37'\ntargetSdkVersion:'37'");
    expect(doctor('release')).toContainEqual({ ok: expect.stringContaining('API 37') });
});

test('the stock bundle exporter is opt-in and never silently drops Android XR requirements', async () => {
    expect(() => godot({ androidBundle: 'false' })).toThrow('takes a boolean');
    expect(godot().outputs.godot.runsOn({ platform, arch: 'x64' })).toBe(false);
    const context = fixture();
    const xr = openxr();
    context.given = { 'godot:export': [{ name: xr.name, value: xr.gives['godot:export'] }] };
    writeFiles(game, { 'project.godot': projectText + '[xr]\nopenxr/enabled=true\nshaders/enabled=true\n' });
    await expect(output.assemble(context)).rejects.toThrow('Use Gradle Build enabled');
    expect(calls).toHaveLength(0);
});

test.each([
    ['gradle_build/use_gradle_build', true],
    ['gradle_build/export_format', 1],
    ['custom_template/debug', 'custom.apk'],
    ['apk_expansion/enable', true],
    ['package/signed', true],
    ['architectures/arm64-v8a', false],
    ['package/unique_name', 'com.other.game'],
])('an export contributor cannot change the stock Android plan through %s', async (key, option) => {
    writeFiles(game, { 'export_presets.cfg': preset + 'package/signed=false\narchitectures/arm64-v8a=true\n' });
    const context = fixture();
    context.given = { 'godot:export': [{ name: 'other', value: () => ({ [key]: option }) }] };
    await expect(output.assemble(context)).rejects.toThrow(key);
    expect(calls).toHaveLength(0);
});

test('matching Android settings and unrelated overrides still reach the export', async () => {
    const context = fixture();
    const value = () => ({ 'package/signed': false, 'architectures/x86_64': true, 'permissions/internet': true });
    context.given = { 'godot:export': [{ name: 'other', value }] };
    await output.assemble(context);
    const call = calls.find(({ argv }) => argv.includes('--export-debug'));
    expect(JSON.parse(call.options.env.CROSSBIND_GODOT_OVERRIDES)).toMatchObject(value());
});

test('the editor gets an adb server of its own, so the one that holds the open devices outlives the build', async () => {
    await output.assemble(fixture());
    const runs = calls.filter(({ argv }) => argv[0] === editor && argv.includes('--headless'));
    expect(runs.map(({ options }) => options.env.ANDROID_ADB_SERVER_PORT)).toEqual(runs.map(() => '5039'));
    expect(runs.length).toBeGreaterThan(1);
});

test('Godot advertises the Android phone ABIs and only counts a release upload key as signed', () => {
    const context = fixture('release');
    expect(output.forms.android).toEqual(expect.arrayContaining(['apk', 'aab']));
    expect(output.runsOn({ platform, arch: 'x64' })).toBe(true);
    expect(output.runsOn({ platform, arch: 'arm' })).toBe(true);
    expect(output.product.facts(context)).toMatchObject({ id: 'com.example.game', version: '3.1', number: 12, isSigned: false });
    expect(output.product.facts({ ...context, settings: signed() }).isSigned).toBe(true);
    expect(output.product.facts({ ...fixture(), settings: signed() }).isSigned).toBe(false);
});

test('debug signs a single APK using a test key and asks the plugin for exactly the selected ABIs', async () => {
    const context = fixture();
    context.targets.pop();
    const files = await output.assemble({ ...context, settings: signed() });
    expect(Object.values(files)).toEqual([{ form: 'apk', name: 'sample.android.debug.apk' }]);
    const call = calls.find(({ argv }) => argv.includes('--export-debug'));
    expect(JSON.parse(call.options.env.CROSSBIND_GODOT_OVERRIDES)).toMatchObject({
        'architectures/arm64-v8a': true, 'architectures/x86_64': false, 'architectures/x86': false,
        'architectures/armeabi-v7a': false, 'version/code': 12, 'package/signed': false,
    });
    expect(calls.flatMap(call => call.argv)).not.toContain(signed().ANDROID_KEYSTORE);
    const expected = JSON.parse(fs.readFileSync(upath.join(context.work, 'export/expected.json')));
    expect(expected.abis).toEqual(['arm64-v8a']);
    expect(Object.keys(expected.files)).toContain('lib/arm64-v8a/libcrossbind.android.debug.arm64.so');
});

test('a TV game holds the 32-bit library beside the 64-bit one where the build asks for it', async () => {
    const context = fixture('debug', ['arm64', 'arm']);
    await output.assemble(context);
    const call = calls.find(({ argv }) => argv.includes('--export-debug'));
    expect(JSON.parse(call.options.env.CROSSBIND_GODOT_OVERRIDES)).toMatchObject({
        'architectures/arm64-v8a': true, 'architectures/armeabi-v7a': true, 'architectures/x86_64': false,
    });
    const expected = JSON.parse(fs.readFileSync(upath.join(context.work, 'export/expected.json')));
    expect(expected.abis).toEqual(['arm64-v8a', 'armeabi-v7a']);
    expect(Object.keys(expected.files)).toContain('lib/armeabi-v7a/libcrossbind.android.debug.arm32.so');
    fs.copyFileSync(upath.join(game, bin, libraryNameOf(context.targets[0])), upath.join(game, bin, libraryNameOf(context.targets[1])));
    await expect(output.assemble(context)).rejects.toThrow('android arm library');
});

test('release makes an APK and AAB with credentials passed by secret environment alone', async () => {
    const onlyPython = (argv, options) => {
        if (argv[0] === 'python3') throw new Error('python3 missing');
        return run(argv, options);
    };
    const files = await output.assemble({ ...fixture('release'), settings: signed(), run: onlyPython });
    expect(Object.values(files).map(({ name }) => name)).toEqual(['sample.android.apk', 'sample.android.aab']);
    const commands = calls.map(call => call.argv.join(' '));
    expect(commands.join('\n')).not.toMatch(/secret-a|secret-b/);
    expect(commands.some(command => command.includes('jarsigner') && command.includes('-verify -strict'))).toBe(true);
    expect(calls.find(({ argv }) => argv.includes('sign')).options.secrets).toMatchObject({ STORE_PASS: 'secret-a', KEY_PASS: 'secret-b' });
    for (const { options } of calls.filter(({ argv }) => argv[0] === editor)) {
        expect(options.env).toMatchObject({ CROSSBIND_ANDROID_KEYSTORE: '', CROSSBIND_ANDROID_KEYSTORE_PASSWORD: '', CROSSBIND_ANDROID_KEY_PASSWORD: '' });
        expect(options.secrets).toBeUndefined();
    }
    const helpers = calls.filter(({ argv }) => argv[0] === 'python');
    expect(helpers.map(({ argv }) => argv[2] ?? argv[1])).toEqual(['--version', 'prepare', 'verify', 'bundle', 'verify']);
    for (const { options } of helpers) {
        expect(options.env.CROSSBIND_ANDROID_KEYSTORE_PASSWORD).toBe('');
        expect(options.secrets).toBeUndefined();
    }
});

test('a Play bundle does not emit a spare APK and never falls back to the debug key', async () => {
    const context = { ...fixture('release'), forms: ['aab'] };
    await expect(output.assemble(context)).rejects.toThrow(/upload key/);
    expect(Object.values(await output.assemble({ ...context, settings: signed() }))).toEqual([{ name: 'sample.android.aab', form: 'aab' }]);
    expect(calls.some(({ argv }) => argv.includes('sign'))).toBe(false);
});

test.each([
    "package: name='com.godot.game' compileSdkVersion='35'\ntargetSdkVersion:'35'",
    "package: name='com.godot.game' compileSdkVersion='35'\ntargetSdkVersion:'36'",
    "package: name='com.godot.game' compileSdkVersion='36'\ntargetSdkVersion:'35'",
    "package: name='com.godot.game' compileSdkVersion='36'",
])('rejects old or incomplete stock templates before importing or signing a Play release (%s)', async badging => {
    const context = { ...fixture('release'), settings: signed() };
    context.run = (argv, options) => argv.includes('badging') && argv.at(-1).endsWith('android_release.apk') ? badging : run(argv, options);
    await expect(output.assemble(context)).rejects.toThrow(/API 36.*4\.6\.3/);
    expect(calls.some(({ argv }) => argv.includes('--import') || argv.includes('sign') || argv.includes('build-bundle'))).toBe(false);
    const files = await output.assemble({ ...context, settings: { GODOT: editor } });
    expect(Object.values(files).map(file => file.form)).toEqual(['apk']);
});

test.each(['compileSdkVersion', 'targetSdkVersion'])('checks the final Play manifest %s independently of the template', async key => {
    const context = { ...fixture('release'), settings: signed(), forms: ['aab'] };
    context.run = (argv, options) => argv.includes('manifest')
        ? run(argv, options).replace(`${key}="36"`, `${key}="35"`) : run(argv, options);
    await expect(output.assemble(context)).rejects.toThrow(/bundle.*API 36/);
    expect(fs.existsSync(upath.join(context.work, 'export/export.json'))).toBe(false);
});

test('fails before starting Godot if a requested Android library is absent or the wrong CPU', async () => {
    const context = fixture();
    const first = upath.join(game, bin, libraryNameOf(context.targets[0]));
    const second = upath.join(game, bin, libraryNameOf(context.targets[1]));
    fs.copyFileSync(first, second);
    await expect(output.assemble(context)).rejects.toThrow(/x64 library/);
    fs.unlinkSync(second);
    await expect(output.assemble(context)).rejects.toThrow(/android.debug.x86_64/);
    expect(calls).toHaveLength(0);
});

test('caches the intact unsigned bytes only and re-signs with the current key on every run', async () => {
    const context = { ...fixture('release'), settings: signed(), forms: ['apk'] };
    const exports = () => calls.filter(({ argv }) => argv.includes('--export-release'));
    await output.assemble(context);
    const raw = exports()[0].argv.at(-1);
    const prepared = upath.join(context.work, 'export/unsigned.apk');
    fs.writeFileSync(prepared, 'changed by icon preparation');
    context.settings.ANDROID_KEYSTORE_PASSWORD = 'new-password';
    await output.assemble(context);
    expect(exports()).toHaveLength(1);
    expect(fs.readFileSync(prepared, 'utf8')).toBe('unsigned');
    expect(calls.filter(({ argv }) => argv.includes('sign')).map(({ options }) => options.secrets.STORE_PASS)).toEqual(['secret-a', 'new-password']);
    fs.writeFileSync(raw, 'tampered');
    await output.assemble(context);
    expect(exports()).toHaveLength(2);
    writeFiles(game, { 'main.tscn': 'changed scene' });
    await output.assemble(context);
    expect(exports()).toHaveLength(3);
});

test('checks Godot manifest data before accepting the package', async () => {
    const context = fixture();
    context.run = (argv, options) => argv.includes('badging') ? "package: name='org.other'" : run(argv, options);
    await expect(output.assemble(context)).rejects.toThrow(/different Android package/);
    expect(fs.existsSync(upath.join(context.work, 'export/export.json'))).toBe(false);
});

test('checks real archive data, missing ABIs, duplicate restoration and accidental keys', ({ skip }) => {
    let python;
    try {
        python = pythonFor(undefined, { archive: true });
    } catch (error) {
        skip(error.message);
    }
    const helper = upath.resolve(import.meta.dirname, '../../../extensions/godot/src/androidArchive.py');
    const invoke = (...args) => execFileSync(python, [helper, ...args], { stdio: 'pipe' });
    const apk = upath.join(root, 'test.apk');
    const template = upath.join(root, 'stock.apk');
    const expected = upath.join(root, 'expected.json');
    const zip = (file, entries) => execFileSync(python, ['-c', [
        'import json, sys, zipfile',
        'with zipfile.ZipFile(sys.argv[1], "w") as archive:',
        '    for name, value in json.loads(sys.argv[2]).items(): archive.writestr(name, value)',
    ].join('\n'), file, JSON.stringify(entries)]);
    const themed = 'res/mipmap-anydpi-v26/themed_icon.xml';
    const engine = 'lib/arm64-v8a/libgodot_android.so';
    const extension = `res://${bin}/crossbind.gdextension`;
    zip(template, { [themed]: 'stock' });
    zip(apk, { [engine]: 'engine', 'assets/.godot/extension_list.cfg': `${extension}\r\n` });
    invoke('prepare', apk, template);
    invoke('prepare', apk, template);
    const plan = { extension, dataFolder: '.godot', abis: ['arm64-v8a'], files: {} };
    writeFiles(root, { 'expected.json': plan });
    invoke('verify', apk, expected);
    writeFiles(root, { 'expected.json': { ...plan, extension: 'res://missing.gdextension' } });
    expect(() => invoke('verify', apk, expected)).toThrow(/does not load crossbind.gdextension/);
    writeFiles(root, { 'expected.json': { ...plan, abis: ['arm64-v8a', 'x86_64'] } });
    expect(() => invoke('verify', apk, expected)).toThrow(/Unexpected Godot Android ABIs/);
    writeFiles(root, { 'expected.json': { ...plan, files: { [themed]: 'different' } } });
    expect(() => invoke('verify', apk, expected)).toThrow(/export changed/);
    zip(apk, { 'assets/upload.p12': 'key' });
    expect(() => invoke('prepare', apk, template)).toThrow(/contains a keystore/);
});

test('rejects conflicting templates, invalid metadata and an absent SDK before export', async () => {
    const context = fixture();
    expect(() => output.product.facts({ ...context, number: -1 })).toThrow(/version\/code/);
    writeFiles(game, { 'export_presets.cfg': preset + 'gradle_build/use_gradle_build=true\n' });
    await expect(output.assemble(context)).rejects.toThrow(/Gradle/);
    writeFiles(game, { 'export_presets.cfg': preset });
    vi.stubEnv('ANDROID_HOME', upath.join(root, 'absent'));
    await expect(output.assemble(context)).rejects.toThrow(/Build Tools/);
    expect(calls).toHaveLength(0);
});
