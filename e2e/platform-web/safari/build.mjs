// With the macOS and iOS SDKs in Xcode, run node e2e/platform-web/safari/build.mjs.
import assert from 'node:assert/strict';
import { execFileSync } from 'node:child_process';
import fs from 'node:fs';
import { join, relative } from 'node:path';
import { fileURLToPath } from 'node:url';
import { name, id } from './crossbind.config.mjs';

const pkg = new URL(import.meta.resolve('crossbind/package.json'));
const cli = fileURLToPath(new URL(JSON.parse(fs.readFileSync(pkg)).bin.crossbind, pkg));
const run = (program, args, cwd) => execFileSync(program, args, { cwd, timeout: 180000, stdio: 'inherit' });
const info = folder => JSON.parse(execFileSync('plutil', ['-convert', 'json', '-o', '-', join(folder, 'Info.plist')]));

if (process.platform !== 'darwin') throw new Error('Safari packaging requires Xcode on macOS.');
run(process.execPath, [cli, 'build'], import.meta.dirname);

const base = join(import.meta.dirname, 'dist');
using scratch = fs.mkdtempDisposableSync(join(import.meta.dirname, 'worker-'));
const work = scratch.path;
const source = join(base, 'safari');
const checkWorker = join(work, 'check-worker');
run('xcrun', ['swiftc', '-module-cache-path', join(work, 'SwiftCache'),
    join(import.meta.dirname, 'CheckWorker.swift'), '-o', checkWorker], work);

async function check({ base, name, id, files, worker, popup, module }, os, platform) {
    const source = join(base, 'safari');
    const manifest = JSON.parse(fs.readFileSync(join(source, 'manifest.json')));
    assert.equal(manifest.background.service_worker, worker);
    assert.equal(manifest.action.default_popup, popup);
    assert.equal(manifest.icons[1024], 'icon.png');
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
        const binary = join(folder, mac ? 'MacOS' : '', metadata.CFBundleExecutable);
        assert(fs.statSync(binary).isFile());
        assert.doesNotMatch(execFileSync('xcrun', ['otool', '-lv', binary], { encoding: 'utf8' }), /LC_CODE_SIGNATURE/);
        assert(!fs.existsSync(join(folder, 'embedded.mobileprovision')));
        assert(!fs.existsSync(join(folder, 'embedded.provisionprofile')));
        assert(!fs.existsSync(join(folder, '_CodeSignature')));
    }
    // Xcode repacks iOS icons as CgBI. Check the decoded dimensions and compare the code byte for byte.
    const icon = execFileSync('sips', ['-g', 'pixelWidth', '-g', 'pixelHeight', join(resources, manifest.icons[1024])], { encoding: 'utf8' });
    assert.match(icon, /pixelWidth: 1024\b/);
    assert.match(icon, /pixelHeight: 1024\b/);
    for (const file of files) {
        assert(fs.readFileSync(join(resources, file)).equals(fs.readFileSync(join(source, file))), file);
    }
    assert(!fs.existsSync(join(resources, 'unlisted.txt')));
    const wasm = await WebAssembly.instantiate(fs.readFileSync(join(resources, module)));
    assert.equal(wasm.instance.exports.add(19, 23), 42);
    run(checkWorker, [resources, worker, module], work);
    console.log('PASS ' + os + ' extension, resource bytes and C++ export in ' + relative(process.cwd(), product));
}

async function checkApps(options) {
    await check(options, 'macOS', 'MacOSX');
    await check(options, 'iOS', 'iPhoneOS');
}

await checkApps({
    base, name, id, worker: 'worker.js', popup: 'popup.html', module: 'add.wasm',
    files: ['manifest.json', 'add.wasm', 'worker.js', 'popup.js', 'popup.html'],
});

// One consumer shares its own prebuilt assets across all three browsers.
const project = join(work, 'consumer');
const src = join(project, 'src');
const worker = 'service.js';
const popup = 'ui/index.html';
const module = 'assets/math.wasm';
const options = {
    name: 'LocalTools', id: 'org.example.localtools', icon: 'logo.png', source: 'src',
    files: ['manifest.json', worker, popup, 'ui/popup.js', module],
};
fs.mkdirSync(join(src, 'ui'), { recursive: true });
fs.mkdirSync(join(src, 'assets'));
fs.copyFileSync(join(source, 'icon.png'), join(project, options.icon));
fs.copyFileSync(join(source, 'add.wasm'), join(src, module));
fs.copyFileSync(join(source, 'popup.html'), join(src, popup));
fs.copyFileSync(join(source, 'popup.js'), join(src, 'ui/popup.js'));
fs.writeFileSync(join(src, worker), fs.readFileSync(join(source, 'worker.js'), 'utf8').replaceAll('add.wasm', module));
fs.writeFileSync(join(src, 'unlisted.txt'), 'Private project file');
const manifest = JSON.parse(fs.readFileSync(join(source, 'manifest.json')));
delete manifest.icons;
manifest.name = options.name;
manifest.action.default_popup = popup;
manifest.background.service_worker = worker;
fs.writeFileSync(join(src, 'manifest.json'), JSON.stringify(manifest));
fs.writeFileSync(join(project, 'package.json'), JSON.stringify({ name: 'local-tools', private: true, version: '1.0.0' }));
fs.writeFileSync(join(project, 'crossbind.config.mjs'), `
import { chrome, firefox, safari } from '@crossbind/extension-web-extension';
const { name, id, icon, ...assets } = { root: import.meta.dirname, ...${JSON.stringify(options)} };
export default {
    page: 'chrome', platforms: ['wasm'], output: ['chrome', 'firefox', 'safari'],
    extensions: [
        chrome(assets),
        firefox({ ...assets, id: 'tools@example.org', dataCollection: { required: ['none'] } }),
        safari({ ...assets, name, id, icon }),
    ],
};
`);
execFileSync(process.execPath, [cli, 'build'], {
    cwd: project, timeout: 180000, stdio: 'inherit', env: { ...process.env, WASM_CXX: join(project, 'no-compiler') },
});
const dist = join(project, 'dist');
await checkApps({ ...options, base: dist, worker, popup, module });
for (const browser of ['chrome', 'firefox']) {
    const zip = join(dist, browser + '.zip');
    const read = file => execFileSync('unzip', ['-p', zip, file]);
    const packed = JSON.parse(read('manifest.json'));
    assert.deepEqual(packed.background, browser === 'chrome' ? { service_worker: worker } : { scripts: [worker] });
    assert.equal(packed.icons, undefined);
    assert.equal(packed.action.default_popup, popup);
    assert.deepEqual(read(module), fs.readFileSync(join(src, module)));
}
assert.deepEqual(JSON.parse(fs.readFileSync(join(src, 'manifest.json'))), manifest);
console.log('PASS Chrome, Firefox and Safari built together from one page');
