// node e2e/platform-godot-ios/cli.mjs
// Build in an isolated copy so the editor only scans game assets. No app signing or deployment.
import assert from 'node:assert/strict';
import { execFileSync, spawnSync } from 'node:child_process';
import { copyFileSync, existsSync, mkdirSync, mkdtempSync, readFileSync, writeFileSync } from 'node:fs';
import { join, resolve } from 'node:path';
import { archivedBinary, archivedPrivacy, assertArchiveIdentity } from '../../extensions/app-store/src/archive.js';
import { unreasonedApis } from '../../extensions/app-store/src/kit.js';

const root = resolve(import.meta.dirname, '../..');
const desktop = join(root, 'extensions/godot/test/desktop');
const base = join(root, '.chatgpt/validation/godot-ios');
mkdirSync(base, { recursive: true });
const game = mkdtempSync(join(base, 'cli-'));
console.log('Godot iOS fixture', game);
mkdirSync(join(game, 'src/native'), { recursive: true });
for (const file of ['main.tscn', 'src/native/probe.cpp', 'probe.txt', 'profile.json']) copyFileSync(join(desktop, file), join(game, file));
for (const file of ['project.godot', 'main.gd', 'export_presets.cfg']) copyFileSync(join(import.meta.dirname, file), join(game, file));
copyFileSync(join(root, 'e2e/desktop-app/icon.png'), join(game, 'icon.png'));
const config = new URL('./crossbind.config.js', import.meta.url).href;
writeFileSync(join(game, 'crossbind.config.mjs'), `export { default } from ${JSON.stringify(config)};\n`);

// The team is a test value used only to pin the local package. No signing identity or publisher credentials.
const team = 'CBTEST0001';
const number = 42;
const product = { id: 'dev.crossbind.godot.probe', version: '1.0', team };
function build(platform, type, ...args) {
    execFileSync(process.execPath, [join(root, 'core/crossbind/src/cli.js'), 'build', '-o', 'godot', '-p', platform, '-b', type, ...args], {
        cwd: game, stdio: 'inherit',
        env: {
            ...process.env, GODOT_ADDON_ONLY: platform === 'macos' ? '1' : '0',
            CROSSBIND_GODOT: process.env.CROSSBIND_GODOT ?? join(base, 'Godot.app/Contents/MacOS/Godot'),
            CROSSBIND_XCODE_DEVELOPMENT_TEAM: team, CROSSBIND_BUILD_NUMBER: platform === 'ios' ? String(number) : '',
            CROSSBIND_APPLE_API_KEY: '', CROSSBIND_APPLE_API_KEY_ID: '', CROSSBIND_APPLE_API_ISSUER: '',
            CMAKE_BUILD_PARALLEL_LEVEL: '2',
        },
    });
}

build('macos', 'debug');
build('ios', 'release');
const archive = join(game, 'dist/Probe.ios.xcarchive');
// Exercise the store adapter's read-only checks on the published artifact without credentials or upload.
assertArchiveIdentity(archive, product.id, product.version, number);
assert.deepEqual(unreasonedApis(archivedBinary(archive), archivedPrivacy(archive)), []);
const exported = join(game, '.crossbind/build/distribution/godot/ios/release/export/Probe.pck');
for (const output of ['Probe.ios.xcarchive/Products/Applications/Probe.app', 'Probe.ios-simulator.app']) {
    const app = join(game, 'dist', output);
    const signature = spawnSync('codesign', ['--display', app], { encoding: 'utf8' });
    assert.notEqual(signature.status, 0);
    assert.match(signature.stderr, /not signed at all/);
    assert.deepEqual(readFileSync(join(app, 'Probe.pck')), readFileSync(exported));
    assert.ok(existsSync(join(app, 'Probe')), 'Missing executable in ' + app);
    const info = JSON.parse(execFileSync('plutil', ['-convert', 'json', '-o', '-', join(app, 'Info.plist')]));
    assert.equal(info.CFBundleVersion, String(number));
    for (const key of ['NSCameraUsageDescription', 'NSPhotoLibraryUsageDescription', 'NSMicrophoneUsageDescription']) {
        assert.ok(!Object.hasOwn(info, key), 'Unexpected permission prompt ' + key);
    }
    assert.ok(existsSync(join(app, info.UILaunchStoryboardName + '.storyboardc', 'Info.plist')));
    const icons = JSON.parse(execFileSync('xcrun', ['assetutil', '--info', join(app, 'Assets.car')]));
    const primary = info.CFBundleIcons.CFBundlePrimaryIcon.CFBundleIconName;
    assert.ok(icons.some(icon => icon.Name === primary && icon.PixelWidth === 1024 && icon.PixelHeight === 1024 && icon.Opaque),
        'Expected an opaque 1024px app icon in ' + app);
}
console.log('PASS: archive identity, privacy, game data, launch screen and app icons.');

// Stage via the CLI. Confirm that only the device archive is in the resulting numbered package.
const staged = join(game, '.staged');
build('ios', 'release', '--stage-package', staged);
const { hashes, ...metadata } = JSON.parse(readFileSync(join(staged, 'package.json'), 'utf8'));
assert.deepEqual(metadata, { format: 1, store: 'app-store', platform: 'ios', ...product, number });
assert.deepEqual(Object.keys(hashes), ['xcarchive']);
const copy = join(staged, 'app.xcarchive');
assertArchiveIdentity(copy, product.id, product.version, number);
assert.deepEqual(archivedPrivacy(copy), archivedPrivacy(archive));
execFileSync('cmp', ['-s', archivedBinary(copy), archivedBinary(archive)]);
console.log('PASS: staged unsigned build', number, 'matches the published executable.');
