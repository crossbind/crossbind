// With the macOS and iOS SDKs in Xcode, run node e2e/platform-web/safari/build.mjs.
import assert from 'node:assert/strict';
import { execFileSync } from 'node:child_process';
import fs from 'node:fs';
import { join, relative } from 'node:path';
import { fileURLToPath } from 'node:url';
import { name, id } from './crossbind.config.mjs';

const files = ['manifest.json', 'add.wasm', 'worker.js', 'popup.js', 'popup.html'];
const cli = new URL(import.meta.resolve('crossbind/package.json'));
const run = (program, args, cwd) => execFileSync(program, args, { cwd, timeout: 180000, stdio: 'inherit' });
const info = folder => JSON.parse(execFileSync('plutil', ['-convert', 'json', '-o', '-', join(folder, 'Info.plist')]));

if (process.platform !== 'darwin') throw new Error('Safari packaging requires Xcode on macOS.');
run(process.execPath, [fileURLToPath(new URL(JSON.parse(fs.readFileSync(cli)).bin.crossbind, cli)), 'build'], import.meta.dirname);

const base = join(import.meta.dirname, 'dist');
using scratch = fs.mkdtempDisposableSync(join(import.meta.dirname, 'worker-'));
const work = scratch.path;
const source = join(base, 'safari');
const manifestPath = join(source, 'manifest.json');
const manifest = JSON.parse(fs.readFileSync(manifestPath));
assert.equal(manifest.background.service_worker, 'worker.js');
assert.equal(manifest.action.default_popup, 'popup.html');
assert.equal(manifest.icons[1024], 'icon.png');
const checkWorker = join(work, 'check-worker');
run('xcrun', ['swiftc', '-module-cache-path', join(work, 'SwiftCache'),
    join(import.meta.dirname, 'CheckWorker.swift'), '-o', checkWorker], work);

for (const [os, platform] of [['macOS', 'MacOSX'], ['iOS', 'iPhoneOS']]) {
    const mac = os === 'macOS';
    const product = join(base, name + '-' + os + '.app');
    const app = mac ? join(product, 'Contents') : product;
    const plugin = join(app, 'PlugIns', name + ' Extension.appex', mac ? 'Contents' : '');
    const resources = mac ? join(plugin, 'Resources') : plugin;
    const extension = info(plugin);
    assert.equal(info(app).CFBundleIdentifier, id);
    assert.equal(extension.CFBundleIdentifier, id + '.Extension');
    assert.equal(extension.NSExtension.NSExtensionPointIdentifier, 'com.apple.Safari.web-extension');
    for (const folder of [app, plugin]) {
        const metadata = info(folder);
        assert.deepEqual(metadata.CFBundleSupportedPlatforms, [platform]);
        assert(fs.statSync(join(folder, mac ? 'MacOS' : '', metadata.CFBundleExecutable)).isFile());
        assert(!fs.existsSync(join(folder, 'embedded.mobileprovision')));
    }
    // Xcode repacks iOS icons as CgBI. Check the decoded dimensions and compare the code byte for byte.
    const icon = execFileSync('sips', ['-g', 'pixelWidth', '-g', 'pixelHeight', join(resources, manifest.icons[1024])], { encoding: 'utf8' });
    assert.match(icon, /pixelWidth: 1024\b/);
    assert.match(icon, /pixelHeight: 1024\b/);
    for (const file of files) {
        assert(fs.readFileSync(join(resources, file)).equals(fs.readFileSync(join(source, file))), file);
    }
    const wasm = await WebAssembly.instantiate(fs.readFileSync(join(resources, 'add.wasm')));
    assert.equal(wasm.instance.exports.add(19, 23), 42);
    run(checkWorker, [resources], work);
    console.log('PASS ' + os + ' extension, resource bytes and C++ export in ' + relative(process.cwd(), product));
}
