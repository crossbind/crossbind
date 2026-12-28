import { execFileSync, spawnSync } from 'node:child_process';
import fs from 'node:fs';
import upath from 'upath';
import { afterEach, beforeEach, expect, test } from 'vitest';
import { makeRoot, writeFiles } from './libraryTree.js';
import godot from '../../../extensions/godot/index.js';
import openxr from '../../../extensions/openxr/index.js';
import appStore from '../../../extensions/app-store/index.js';
import { openPackage, savePackage } from '../src/publish/staged.js';
import { checkRuntime } from '../../../e2e/platform-godot-ios/runtime.mjs';

const spec = godot().outputs.godot;
const fixture = upath.resolve(import.meta.dirname, '../../../e2e/platform-godot-ios');
const library = 'libcrossbind.ios.release.xcframework';
const preset = fs.readFileSync(upath.join(fixture, 'export_presets.cfg'), 'utf8');
let root, context, calls, messages;

// The simulator entry in Godot 4.6.1 advertises two CPUs. Only x86_64 is actually in libgodot.a.
function framework(folder, name, id = 'simulator') {
    writeFiles(folder, {
        'Info.plist': { AvailableLibraries: [
            { SupportedPlatform: 'ios', LibraryIdentifier: 'device', LibraryPath: name },
            { SupportedPlatform: 'ios', SupportedPlatformVariant: 'simulator', LibraryIdentifier: id, LibraryPath: name,
                SupportedArchitectures: ['arm64', 'x86_64'] },
        ] },
        ['device/' + name]: 'arm64',
        ['simulator/' + name]: name === 'libgodot.a' ? context.engineCPUs ?? 'x86_64' : context.simulatorCPUs ?? 'arm64 x86_64',
    });
}

function fakeTools(args, options) {
    calls.push({ args, options });
    const after = flag => args[args.indexOf(flag) + 1];
    const file = args.at(-1);
    if (args[1] === '--version') return context.editorVersion ?? '4.6.1.stable.official.14d19694e\n';
    if (args[1] === '-version') return 'Xcode 27.3';
    if (args[0] === 'plutil' && args[1] === '-remove') {
        const info = JSON.parse(fs.readFileSync(file, 'utf8'));
        delete info[args[2]];
        fs.writeFileSync(file, JSON.stringify(info));
        return '';
    }
    if (args[0] === 'plutil') {
        if (context.badPlist && upath.toUnix(file).endsWith(context.badPlist)) throw new Error('crossbind: plutil failed (1).');
        const info = JSON.parse(fs.readFileSync(file, 'utf8'));
        // macOS 15 rejects JSON extraction when the source plist contains a date.
        if (info.CreationDate && args.includes('json')) throw new Error('invalid object in plist for destination format');
        const value = args[1] === '-extract' ? info[args[2]] : info;
        fs.writeFileSync(after('-o'), JSON.stringify(value));
        return '';
    }
    if (args[1] === 'lipo') return fs.readFileSync(file, 'utf8');
    if (args[1] === 'dwarfdump') return 'UUID: ' + (context.symbolUUID ?? '1234') + ' (arm64)';
    if (args[1] === 'otool' || args[0] === '/bin/bash') {
        if (file.endsWith('libgodot.a') && context.enginePlatform) return context.enginePlatform;
        return ' uuid 1234\n platform ' + (file.includes('simulator') ? 'IOSSIMULATOR' : 'IOS');
    }
    if (args.includes('--export-release')) {
        const dir = upath.dirname(file);
        framework(upath.join(dir, 'Probe.xcframework'), 'libgodot.a');
        framework(upath.join(dir, 'Probe/dylibs/addons/crossbind/bin', library), 'libcrossbind.a', context.slice);
        writeFiles(dir, {
            'Probe.pck': 'data',
            'Probe/Probe-Info.plist': { NSCameraUsageDescription: '', NSMicrophoneUsageDescription: 'Record voice notes' },
        });
    }
    if (args[0] === 'xcodebuild') {
        const sdk = after('-sdk');
        const app = sdk === 'iphoneos' ? upath.join(after('-archivePath'), 'Products/Applications/Probe.app')
            : upath.join(after('-derivedDataPath'), 'Build/Products/Release-iphonesimulator/Probe.app');
        const cpu = args.find(item => item.startsWith('ARCHS=')).slice('ARCHS='.length);
        const identity = { CFBundleIdentifier: context.product.id, CFBundleVersion: String(context.number), CFBundleShortVersionString: '1.0' };
        if (sdk === 'iphoneos') writeFiles(after('-archivePath'), {
            'Info.plist': {
                CreationDate: '2026-12-28T13:36:25Z',
                ApplicationProperties: { ...identity, Architectures: [cpu], ApplicationPath: 'Applications/Probe.app', ...context.archive },
            },
        });
        writeFiles(app, {
            'Info.plist': { ...identity, DTPlatformName: sdk, CFBundleExecutable: 'Probe', CFBundlePackageType: 'APPL',
                CFBundleIcons: { CFBundlePrimaryIcon: { CFBundleIconName: 'AppIcon' } }, MinimumOSVersion: '15.1' },
            'Assets.car': 'icons',
            ...context.extraFiles,
            'Probe.pck': 'data', Probe: cpu,
        });
        const map = args.find(item => item.startsWith('LD_MAP_FILE_PATH=')).slice('LD_MAP_FILE_PATH='.length);
        fs.writeFileSync(map, context.map ?? '0x1234 0x10 [12] _crossbind_init\n');
    }
    return '';
}

beforeEach(() => {
    root = makeRoot();
    const game = upath.join(root, 'game');
    const program = process.platform === 'win32' ? 'godot.exe' : 'godot';
    const editor = upath.join(root, program);
    writeFiles(root, { [program]: '', _sc_: '', 'editor_data/export_templates/4.6.1.stable/ios.zip': '' });
    if (process.platform !== 'win32') fs.chmodSync(editor, 0o755);
    writeFiles(game, {
        'project.godot': fs.readFileSync(upath.join(fixture, 'project.godot'), 'utf8'),
        'export_presets.cfg': preset, 'icon.png': 'icon', 'addons/crossbind/plugin.cfg': '',
        'addons/crossbind/bin/crossbind.gdextension': '[libraries]\nios.release = "res://addons/crossbind/bin/' + library + '"\n',
        ['addons/crossbind/bin/' + library + '/Info.plist']: '',
    });
    calls = [];
    messages = [];
    context = {
        project: { root: game, name: 'Probe' }, work: upath.join(root, 'build'), outDir: 'dist',
        platform: 'ios', buildType: 'release', settings: { GODOT: editor }, number: 7, needs: {},
        targets: ['device', 'simulator'].map(arch => ({ arch, files: { 'libcrossbind.a': {} } })),
        run: fakeTools, log: message => messages.push(message),
    };
    context.product = spec.product.facts(context);
});
afterEach(() => fs.rmSync(root, { recursive: true, force: true }));

test('an unsupported OpenXR export fails before launching the iOS editor', async () => {
    const xr = openxr();
    context.given = { 'godot:export': [{ name: xr.name, value: xr.gives['godot:export'] }] };
    await expect(spec.assemble(context)).rejects.toThrow('Check devices for ios');
    expect(calls).toHaveLength(0);
});

test('Godot exposes iOS devices and simulators with unsigned product facts', () => {
    expect(context.targets.map(({ arch }) => spec.runsOn({ platform: 'ios', arch }))).toEqual([true, true]);
    expect(spec.runsOn({ platform: 'ios', arch: 'x64' })).toBe(false);
    expect(spec.forms.ios).toEqual(['xcarchive', 'app']);
    expect(context.product).toMatchObject({
        name: 'Crossbind Probe', id: 'dev.crossbind.godot.probe', number: 7, version: '1.0',
        isSigned: false, minimumSystem: '15.1', team: undefined,
    });
    expect(spec.product.facts({ ...context, needs: { minimumSystem: '16.0' } }).minimumSystem).toBe('16.0');
});

test('resolves the staging team without signing and never treats the placeholder as a team', async () => {
    context.settings.XCODE_DEVELOPMENT_TEAM = 'CBTEST0001';
    context.product = spec.product.facts(context);
    expect(context.product).toMatchObject({ team: 'CBTEST0001', isSigned: false });
    await spec.assemble(context);
    for (const { args } of calls.filter(({ args }) => args.includes('-scheme'))) {
        expect(args).toEqual(expect.arrayContaining(['DEVELOPMENT_TEAM=', 'CODE_SIGNING_ALLOWED=NO', 'CODE_SIGN_IDENTITY=']));
        expect(args.join(' ')).not.toContain('CBTEST0001');
    }
    context.settings.XCODE_DEVELOPMENT_TEAM = 'XXXXXXXXXX';
    expect(spec.product.facts(context).team).toBeUndefined();
    context.settings.XCODE_DEVELOPMENT_TEAM = 'invalid';
    expect(() => spec.product.facts(context)).toThrow('ten-character Apple team ID');
    writeFiles(context.project.root, { 'export_presets.cfg': preset.replace('XXXXXXXXXX', 'CBTEST0002') });
    expect(spec.product.facts(context).team).toBe('CBTEST0002');
});

test('the App Store package reader accepts the numbered Godot archive only for the selected team', async () => {
    context.targets.pop();
    context.settings.XCODE_DEVELOPMENT_TEAM = 'CBTEST0001';
    context.product = spec.product.facts(context);
    const [[file, { form }]] = Object.entries(await spec.assemble(context));
    const folder = upath.join(root, 'staged');
    const plan = { platform: 'ios', store: appStore(), number: context.number, product: context.product, form };
    await savePackage(folder, plan, [{ file, form }]);
    const wrongTeam = { ...plan, product: { ...plan.product, team: 'CBTEST0002' } };
    await expect(openPackage(folder, wrongTeam, root)).rejects.toThrow('mismatch: team');
    const saved = await openPackage(folder, plan, root);
    expect(saved.number).toBe(context.number);
    expect(saved.files.map(item => item.form)).toEqual(['xcarchive']);
});

test('rejects a provisioning export and a missing extension before starting the editor', async () => {
    const game = context.project.root;
    writeFiles(game, { 'export_presets.cfg': preset.replace('export_project_only=true', 'export_project_only=false') });
    await expect(spec.assemble(context)).rejects.toThrow('application/export_project_only=true');
    writeFiles(game, { 'export_presets.cfg': preset, 'addons/crossbind/bin/crossbind.gdextension': '[libraries]\n' });
    await expect(spec.assemble(context)).rejects.toThrow(library);
    expect(calls).toEqual([]);
});

test('an export contributor cannot switch the unsigned project export to a provisioning export', async () => {
    context.given = { 'godot:export': [{ name: 'other', value: () => ({ 'application/export_project_only': false }) }] };
    await expect(spec.assemble(context)).rejects.toThrow('application/export_project_only');
    expect(calls).toEqual([]);
});

test('an explicit launch mode contributed by an extension takes precedence over the 4.6.1 fallback', async () => {
    context.given = { 'godot:export': [{ name: 'other', value: () => ({ 'storyboard/image_scale_mode': 2 }) }] };
    await spec.assemble(context);
    const exported = calls.find(({ args }) => args.includes('--export-release'));
    expect(JSON.parse(exported.options.env.CROSSBIND_GODOT_OVERRIDES)['storyboard/image_scale_mode']).toBe(2);
    expect(exported.options.env.ANDROID_ADB_SERVER_PORT).toBe('5039');
});

test('reports a missing iOS template before importing the project', async () => {
    fs.unlinkSync(upath.join(root, 'editor_data/export_templates/4.6.1.stable/ios.zip'));
    await expect(spec.assemble(context)).rejects.toThrow('has no iOS export template');
    expect(calls.map(({ args }) => args[1])).toEqual(['--version']);
});

test('tracks the selected external iOS template by content without requiring the stock template', async () => {
    fs.unlinkSync(upath.join(root, 'editor_data/export_templates/4.6.1.stable/ios.zip'));
    const custom = upath.join(root, 'custom ios.zip');
    const write = text => {
        fs.writeFileSync(custom, text);
        fs.utimesSync(custom, 123456, 123456);
    };
    writeFiles(context.project.root, { 'export_presets.cfg': preset + `custom_template/debug="unused.zip"\ncustom_template/release="${custom}"\n` });
    write('one');
    await spec.assemble(context);
    await spec.assemble(context);
    const exports = () => calls.filter(({ args }) => args.includes('--export-release'));
    expect(exports()).toHaveLength(1);
    write('two');
    await spec.assemble(context);
    expect(exports()).toHaveLength(2);
});

test('checks a project-relative iOS template override before importing even when the stock template is installed', async () => {
    context.given = { 'godot:export': [{ name: 'other', value: () => ({ 'custom_template/release': 'res://my-ios.zip' }) }] };
    await expect(spec.assemble(context)).rejects.toThrow('my-ios.zip');
    expect(calls.map(({ args }) => args[1])).toEqual(['--version']);
    writeFiles(context.project.root, { 'my-ios.zip': 'custom' });
    await spec.assemble(context);
});

test('applies an unsigned team placeholder and the required OS version without editing the preset', async () => {
    const input = preset.replace('application/app_store_team_id="XXXXXXXXXX"', '');
    writeFiles(context.project.root, { 'export_presets.cfg': input });
    context.product = spec.product.facts({ ...context, needs: { minimumSystem: '16.0' } });
    context.targets.pop();
    await expect(spec.assemble(context)).rejects.toThrow('unexpected Godot app for iphoneos');
    const exported = calls.find(({ args }) => args.includes('--export-release'));
    expect(JSON.parse(exported.options.env.CROSSBIND_GODOT_OVERRIDES)).toMatchObject({
        'application/app_store_team_id': 'XXXXXXXXXX', 'application/min_ios_version': '16.0',
    });
    expect(fs.readFileSync(upath.join(context.project.root, 'export_presets.cfg'), 'utf8')).toBe(input);
});

test('packages both SDKs with their actual CPU and reuses only intact products', async () => {
    const made = await spec.assemble(context);
    expect(Object.values(made)).toEqual([
        { name: 'Probe.ios.xcarchive', form: 'xcarchive', arch: 'device' },
        { name: 'Probe.ios-simulator.app', form: 'app', arch: 'simulator' },
    ]);
    const builds = () => calls.filter(({ args }) => args.includes('-scheme'));
    expect(builds()).toHaveLength(2);
    expect(builds()[0].args).toEqual(expect.arrayContaining(['archive', 'ARCHS=arm64', 'CODE_SIGNING_ALLOWED=NO']));
    expect(builds()[1].args).toEqual(expect.arrayContaining(['build', 'ARCHS=x86_64', 'CODE_SIGNING_ALLOWED=NO']));
    expect(messages.some(message => message.includes('advertises arm64, x86_64 in Info.plist but contains only x86_64'))).toBe(true);
    expect(messages.some(message => message.includes('requires an iOS Simulator runtime supporting x86_64'))).toBe(true);
    const exported = calls.find(({ args }) => args.includes('--export-release'));
    expect(JSON.parse(exported.options.env.CROSSBIND_GODOT_OVERRIDES)).toEqual({
        'application/version': '7', 'storyboard/image_scale_mode': 1,
    });
    expect(await spec.assemble(context)).toEqual(made);
    expect(builds()).toHaveLength(2);
    fs.unlinkSync(upath.join(Object.keys(made)[1], 'Probe.pck'));
    await spec.assemble(context);
    expect(builds()).toHaveLength(4);
});

test.each([
    ['4.6.1.stable.official.14d19694e', 'storyboard/image_scale_mode=2'],
    ['4.6.2.stable.official.12345678', ''],
])('leaves explicit launch modes and other Godot versions alone (%s)', async (version, option) => {
    context.editorVersion = version;
    const input = preset + '\n' + option + '\n';
    writeFiles(root, { [`editor_data/export_templates/${version.split('.official')[0]}/ios.zip`]: '' });
    writeFiles(context.project.root, { 'export_presets.cfg': input });
    await spec.assemble(context);
    const exported = calls.find(({ args }) => args.includes('--export-release'));
    expect(JSON.parse(exported.options.env.CROSSBIND_GODOT_OVERRIDES)).not.toHaveProperty('storyboard/image_scale_mode');
    expect(fs.readFileSync(upath.join(context.project.root, 'export_presets.cfg'), 'utf8')).toBe(input);
});

test('rejects a simulator slice pointing outside the XCFramework', async () => {
    context.targets.shift();
    context.slice = '../device';
    await expect(spec.assemble(context)).rejects.toThrow('invalid iOS library path');
    expect(calls.some(({ args }) => args.includes('-scheme'))).toBe(false);
});

test('requires a live entry point in the linker map', async () => {
    context.map = '# Dead Stripped Symbols:\n0x1000 0x10 [12] _crossbind_init\n';
    await expect(spec.assemble(context)).rejects.toThrow('did not link crossbind_init');
});

test('rejects incompatible simulator binaries before Xcode starts', async () => {
    context.targets.shift();
    context.simulatorCPUs = 'arm64';
    await expect(spec.assemble(context)).rejects.toThrow('no common iOS simulator architecture');
    expect(calls.some(({ args }) => args.includes('-scheme'))).toBe(false);
});

test('keeps the device archive when the simulator template cannot link the extension', async () => {
    context.simulatorCPUs = 'arm64';
    context.targets.reverse();
    const made = await spec.assemble(context);
    expect(Object.values(made)).toEqual([{ name: 'Probe.ios.xcarchive', form: 'xcarchive', arch: 'device' }]);
    expect(await spec.assemble(context)).toEqual(made);
    expect(calls.filter(({ args }) => args.includes('-scheme'))).toHaveLength(1);
    expect(messages.filter(message => /no common iOS simulator architecture.*x86_64.*arm64/.test(message))).toHaveLength(2);
    context.targets.pop();
    await expect(spec.assemble(context)).rejects.toThrow('no common iOS simulator architecture');
});

test('a broken simulator archive still fails a combined export', async () => {
    context.simulatorCPUs = 'i386';
    await expect(spec.assemble(context)).rejects.toThrow('no supported iOS simulator architecture');
});

const simulator = process.platform === 'darwin' && spawnSync('xcrun', ['--sdk', 'iphonesimulator', '--show-sdk-path']).status === 0;
const cmake = simulator && spawnSync('cmake', ['--version'], { encoding: 'utf8' }).stdout;
const [, major, minor] = String(cmake).match(/cmake version (\d+)\.(\d+)/) ?? [];
test.runIf(major > 3 || (major === '3' && minor >= 28))('an arm64 dependency restricts the actual simulator archive to arm64', () => {
    const script = upath.resolve(import.meta.dirname, '../../../extensions/godot/cpp/merge-ios.cmake');
    const run = (program, ...args) => execFileSync(program, args, { cwd: root, encoding: 'utf8' }).trim();
    const clang = (...args) => run('xcrun', '--sdk', 'iphonesimulator', 'clang', '-mios-simulator-version-min=15.1', ...args);
    writeFiles(root, {
        'main.c': 'int dependency(void); int main(void) { return dependency(); }',
        'lib.c': 'int dependency(void) { return 0; }',
    });
    clang('-arch', 'arm64', '-arch', 'x86_64', '-c', 'main.c');
    run('xcrun', 'libtool', '-static', '-o', 'project.a', 'main.o');
    for (const archs of [['arm64', 'x86_64'], ['arm64']]) {
        clang(...archs.flatMap(cpu => ['-arch', cpu]), '-c', 'lib.c');
        run('xcrun', 'libtool', '-static', '-o', 'my library.a', 'lib.o');
        run('cmake', '-Darchives=project.a;my library.a', '-Doutput=extension.a', '-P', script);
        expect(run('xcrun', 'lipo', '-archs', 'extension.a').split(/\s+/).sort()).toEqual(archs);
        for (const arch of archs) clang('-arch', arch, 'extension.a', '-o', 'probe');
    }
}, 30000);

test('does not publish an app with an embedded provisioning profile', async () => {
    context.targets.pop();
    context.extraFiles = { 'embedded.mobileprovision': 'profile' };
    await expect(spec.assemble(context)).rejects.toThrow('expected an unsigned Godot app');
});

test('accepts a real arm64 simulator slice and rejects a mislabeled device object', async () => {
    context.targets.shift();
    context.engineCPUs = 'arm64 x86_64';
    context.enginePlatform = ' platform IOSSIMULATOR\n platform IOS';
    await expect(spec.assemble(context)).rejects.toThrow('expected IOSSIMULATOR Mach-O objects for arm64');
    expect(calls.some(({ args }) => args.includes('-scheme'))).toBe(false);
    context.enginePlatform = ' platform IOSSIMULATOR';
    await spec.assemble(context);
    expect(calls.find(({ args }) => args.includes('-scheme')).args).toContain('ARCHS=arm64');
});

test.each([
    ['Probe.app/Info.plist', /Probe\.app[\\/]Info\.plist/],
    ['Probe.xcarchive/Info.plist', /ApplicationProperties.*Probe\.xcarchive[\\/]Info\.plist/],
])('a failed read of %s identifies the input and leaves plutil diagnostics visible', async (file, pattern) => {
    context.badPlist = file;
    await expect(spec.assemble(context)).rejects.toThrow(pattern);
    const { args, options } = calls.at(-1);
    expect(options?.isRead).toBeFalsy();
    const output = args[args.indexOf('-o') + 1];
    expect(output).not.toBe('-');
    expect(fs.existsSync(upath.dirname(output))).toBe(false);
});

test('isolates ApplicationProperties before JSON conversion and preserves the dated Xcode archive', async () => {
    context.targets.pop();
    const [archive] = Object.keys(await spec.assemble(context));
    const file = upath.join(archive, 'Info.plist');
    expect(JSON.parse(fs.readFileSync(file, 'utf8'))).toMatchObject({
        CreationDate: '2026-12-28T13:36:25Z', ApplicationProperties: { ApplicationPath: 'Applications/Probe.app' },
    });
    const extract = calls.find(({ args }) => args[1] === '-extract').args;
    const record = extract[extract.indexOf('-o') + 1];
    expect(calls.some(({ args }) => args[1] === '-convert' && args[2] === 'json' && args.at(-1) === record)).toBe(true);
    expect(fs.existsSync(record)).toBe(false);
});

test('uses a separate plist to remove only empty permission prompts', async () => {
    context.targets.pop();
    await spec.assemble(context);
    const settings = calls.find(({ args }) => args.includes('-scheme')).args;
    const copy = settings.find(arg => arg.startsWith('INFOPLIST_FILE=')).slice('INFOPLIST_FILE='.length);
    const original = upath.join(context.work, 'export/Probe/Probe-Info.plist');
    expect(JSON.parse(fs.readFileSync(original, 'utf8')).NSCameraUsageDescription).toBe('');
    expect(JSON.parse(fs.readFileSync(copy, 'utf8'))).toEqual({ NSMicrophoneUsageDescription: 'Record voice notes' });
});

test.each([
    [{ archive: { SigningIdentity: 'Unexpected identity' } }, 'unexpected signing identity or team'],
    [{ archive: { Team: 'CBTEST0001' } }, 'unexpected signing identity or team'],
    [{ archive: { CFBundleVersion: '99' } }, 'archive metadata does not match'],
    [{ archive: { ApplicationPath: 'Applications/Other.app' } }, 'archive metadata does not match'],
    [{ symbolUUID: '5678' }, 'mismatched debug symbols'],
    [{ extraFiles: { 'Assets.car': '' } }, 'missing compiled AppIcon'],
])('rejects an incomplete or inconsistent device archive %j', async (changes, message) => {
    context.targets.pop();
    Object.assign(context, changes);
    await expect(spec.assemble(context)).rejects.toThrow(message);
});

test('the simulator probe checks the runtime against the published binary before installing', () => {
    const runtime = { isAvailable: true, name: 'iOS 27.0', supportedArchitectures: ['arm64'] };
    expect(() => checkRuntime('Probe.app', runtime, () => 'x86_64\n')).toThrow('iOS 27.0 supports only arm64');
    expect(() => checkRuntime('Probe.app', runtime, () => 'arm64\n')).not.toThrow();
    expect(() => checkRuntime('Probe.app', { ...runtime, supportedArchitectures: ['arm64', 'x86_64'] }, () => 'x86_64')).not.toThrow();
});
