// node e2e/platform-godot-ios/build.mjs [--export [path/to/Crossbind.xcframework]]
// --export also needs the desktop fixture's macOS debug addon and a Godot 4.6.1
// editor with its iOS template. Point CROSSBIND_GODOT at the editor executable.
import assert from 'node:assert/strict';
import { execFileSync } from 'node:child_process';
import { copyFileSync, cpSync, existsSync, mkdirSync, mkdtempSync, readFileSync, writeFileSync } from 'node:fs';
import { join, relative, resolve } from 'node:path';
import { programOf, templatesOf, versionOf } from '../../extensions/godot/src/editor.js';
import { dataOf, dataSource } from '../../extensions/godot/src/native.js';

const fixture = import.meta.dirname;
const godot = resolve(fixture, '../../extensions/godot');
const desktop = join(godot, 'test/desktop');
const base = resolve(fixture, '../../.chatgpt/validation/godot-ios');
const sdks = { iphoneos: 'IOS', iphonesimulator: 'IOSSIMULATOR' };
const architectures = { iphoneos: ['arm64'], iphonesimulator: ['arm64', 'x86_64'] };
const run = (program, ...args) => execFileSync(program, args, {
    encoding: 'utf8', stdio: 'pipe', maxBuffer: 16 * 1024 * 1024,
    env: { ...process.env, PYTHONDONTWRITEBYTECODE: '1', CROSSBIND_GODOT_OVERRIDES: '' },
}).trim();
const xcrun = (...args) => run('xcrun', ...args);
const plist = file => JSON.parse(run('plutil', '-convert', 'json', '-o', '-', file));

function verifyFramework(framework) {
    const { AvailableLibraries: libraries } = plist(join(framework, 'Info.plist'));
    assert.equal(libraries.length, 2);
    for (const [sdk, platform] of Object.entries(sdks)) {
        const variant = sdk === 'iphoneos' ? undefined : 'simulator';
        const slice = libraries.find(item => item.SupportedPlatformVariant === variant);
        assert.equal(slice?.SupportedPlatform, 'ios');
        assert.deepEqual(slice.SupportedArchitectures.sort(), architectures[sdk]);
        const library = join(framework, slice.LibraryIdentifier, slice.LibraryPath);
        assert.deepEqual(xcrun('lipo', '-archs', library).split(/\s+/).sort(), architectures[sdk]);
        for (const arch of architectures[sdk]) {
            const headers = xcrun('otool', '-arch', arch, '-lv', library);
            const platforms = [...headers.matchAll(/^\s*platform\s+(\S+)/gm)].map(match => match[1]);
            assert.ok(platforms.length && platforms.every(value => value === platform), `Incorrect platform in ${sdk} archive`);
            assert.match(xcrun('nm', '-arch', arch, '-gU', library), /\bT _crossbind_init$/m);
        }
    }
}

function buildFramework(out) {
    // Keep Ninja's native builds between runs. Export into a new folder so stale slices cannot pass.
    const data = dataOf({ [join(desktop, 'probe.txt')]: 'probe.txt' });
    const source = join(base, 'data.cpp');
    const text = dataSource(data, { CROSSBIND_PROBE_DATA: '_CROSSBIND_DATA_PATH_/probe.txt' });
    if (!existsSync(source) || readFileSync(source, 'utf8') !== text) writeFileSync(source, text);
    const libraries = [];
    for (const sdk of Object.keys(sdks)) {
        const build = join(base, sdk === 'iphoneos' ? sdk : 'sim-universal');
        const sysroot = xcrun('--sdk', sdk, '--show-sdk-path');
        run('cmake', '-S', fixture, '-B', build, '-G', 'Ninja', '-DCMAKE_SYSTEM_NAME=iOS',
            '-DCMAKE_OSX_SYSROOT=' + sysroot, '-DCMAKE_OSX_ARCHITECTURES=' + architectures[sdk].join(';'), '-DCMAKE_SYSTEM_PROCESSOR=arm64',
            '-DCMAKE_OSX_DEPLOYMENT_TARGET=15.1', '-DCMAKE_BUILD_TYPE=Release', '-DPROBE_DATA=' + source);
        run('cmake', '--build', build, '-j2');
        libraries.push('-library', join(build, 'libcrossbind.a'));
    }
    const framework = join(out, 'Crossbind.xcframework');
    run('xcodebuild', '-create-xcframework', ...libraries, '-output', framework);
    verifyFramework(framework);
    console.log('Verified', relative(process.cwd(), framework));
    return framework;
}

function exportProject(out, framework) {
    const editor = programOf(process.env.CROSSBIND_GODOT ?? join(base, 'Godot.app'));
    assert.ok(existsSync(editor), 'Set CROSSBIND_GODOT to a Godot 4.6.1 editor with the iOS template.');
    const version = versionOf(run(editor, '--headless', '--version'));
    assert.equal(version.templates, '4.6.1.stable');
    const template = join(templatesOf(editor, version), 'ios.zip');
    assert.ok(existsSync(template), 'Missing Godot iOS template at ' + template);
    const hostBin = join(desktop, 'addons/crossbind/bin');
    const descriptor = join(hostBin, 'crossbind.gdextension');
    const host = existsSync(descriptor) && readFileSync(descriptor, 'utf8')
        .match(/^macos\.debug = "res:\/\/addons\/crossbind\/bin\/(libcrossbind\.macos\.debug\.[a-f0-9]+\.dylib)"$/m)?.[1];
    assert.ok(host, 'Build the desktop Godot fixture for macOS debug with GODOT_ADDON_ONLY=1 first.');
    const game = join(out, 'game');
    const addon = join(game, 'addons/crossbind');
    const bin = join(addon, 'bin');
    mkdirSync(join(bin, 'data'), { recursive: true });
    for (const name of ['project.godot', 'export_presets.cfg', 'main.gd']) copyFileSync(join(fixture, name), join(game, name));
    copyFileSync(join(desktop, 'main.tscn'), join(game, 'main.tscn'));
    for (const name of ['plugin.cfg', 'plugin.gd', 'export_plugin.gd']) {
        copyFileSync(join(godot, 'addons/crossbind', name), join(addon, name));
    }
    copyFileSync(join(fixture, '../desktop-app/icon.png'), join(game, 'icon.png'));
    copyFileSync(join(desktop, 'probe.txt'), join(bin, 'data/probe.txt'));
    writeFileSync(join(bin, 'data/.gdignore'), '');
    copyFileSync(join(fixture, 'crossbind.gdextension'), join(bin, 'crossbind.gdextension'));
    copyFileSync(join(hostBin, host), join(bin, 'libcrossbind.dylib'));
    cpSync(framework, join(bin, 'Crossbind.xcframework'), { recursive: true });
    const project = join(out, 'export');
    mkdirSync(project);
    run(editor, '--headless', '--path', game, '--export-release', 'iOS', join(project, 'Probe.ipa'));
    assert.match(readFileSync(join(project, 'Probe/dummy.cpp'), 'utf8'), /register_dynamic_symbol\(.*"crossbind_init"/);
    verifyFramework(join(project, 'Probe/dylibs/addons/crossbind/bin/Crossbind.xcframework'));
    return project;
}

function buildApp(out, project, sdk) {
    const device = sdk === 'iphoneos';
    // The 4.6.1 release kit lists arm64 in its simulator plist, but actually ships an x86_64 archive.
    const engine = join(project, 'Probe.xcframework');
    const slice = plist(join(engine, 'Info.plist')).AvailableLibraries.find(item =>
        item.SupportedPlatform === 'ios' && item.SupportedPlatformVariant === (device ? undefined : 'simulator'));
    assert.ok(slice, `Missing Godot ${sdk} slice`);
    const available = xcrun('lipo', '-archs', join(engine, slice.LibraryIdentifier, slice.LibraryPath)).split(/\s+/);
    const arch = architectures[sdk].find(candidate => available.includes(candidate));
    assert.ok(arch, `No compatible ${sdk} architecture in Godot template (${available.join(', ')})`);
    const derived = join(out, 'DerivedData', sdk);
    const archive = join(out, 'Probe.xcarchive');
    const map = join(out, sdk + '.map');
    run('xcodebuild', '-quiet', '-jobs', '2', '-project', join(project, 'Probe.xcodeproj'),
        '-scheme', 'Probe', '-configuration', 'Release', '-sdk', sdk, '-derivedDataPath', derived,
        '-destination', device ? 'generic/platform=iOS' : 'generic/platform=iOS Simulator',
        'ARCHS=' + arch, 'DEVELOPMENT_TEAM=', 'CODE_SIGNING_ALLOWED=NO', 'CODE_SIGNING_REQUIRED=NO',
        'CODE_SIGN_IDENTITY=', 'OTHER_LDFLAGS=$(inherited) -Xlinker -no_adhoc_codesign',
        'LD_GENERATE_MAP_FILE=YES', 'LD_MAP_FILE_PATH=' + map,
        ...(device ? ['-archivePath', archive, 'archive'] : ['build']));
    const app = device ? join(archive, 'Products/Applications/Probe.app')
        : join(derived, 'Build/Products/Release-iphonesimulator/Probe.app');
    const binary = join(app, 'Probe');
    assert.equal(plist(join(app, 'Info.plist')).DTPlatformName, sdk);
    assert.equal(xcrun('lipo', '-archs', binary), arch);
    const headers = xcrun('otool', '-lv', binary);
    assert.equal(headers.match(/^\s*platform\s+(\S+)/m)?.[1], sdks[sdk]);
    assert.doesNotMatch(headers, /LC_CODE_SIGNATURE/);
    assert.equal(existsSync(join(app, 'embedded.mobileprovision')), false);
    // Godot permits an undefined entry point. Check the live symbols even when Xcode strips the executable.
    const linked = readFileSync(map, 'utf8').split('# Dead Stripped Symbols:')[0];
    assert.ok(/^0x.*\s_crossbind_init$/m.test(linked), 'Missing linked GDExtension entry');
    assert.ok(/^0x.*CrossbindProbe.*_bind_methods/m.test(linked), 'Missing linked probe class');
    const pack = readFileSync(join(app, 'Probe.pck'));
    assert.deepEqual(pack, readFileSync(join(project, 'Probe.pck')));
    assert.ok(pack.includes('addons/crossbind/bin/data/probe.txt'));
    assert.ok(pack.includes('addons/crossbind/bin/crossbind.gdextension'));
    console.log('Verified unsigned', sdk, arch, relative(process.cwd(), app));
}

assert.ok(process.argv.length === 2 || (process.argv.length <= 4 && process.argv[2] === '--export'),
    'Usage: node e2e/platform-godot-ios/build.mjs [--export [path/to/Crossbind.xcframework]]');
mkdirSync(base, { recursive: true });
const out = mkdtempSync(join(base, 'run-'));
// Reuse a verified native build when iterating on the game alone.
const framework = process.argv[3] ? resolve(process.argv[3]) : buildFramework(out);
if (process.argv[3]) verifyFramework(framework);
if (process.argv[2] === '--export') {
    const project = exportProject(out, framework);
    for (const sdk of Object.keys(sdks)) buildApp(out, project, sdk);
}
