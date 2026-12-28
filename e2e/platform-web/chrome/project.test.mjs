import assert from 'node:assert/strict';
import { execFileSync } from 'node:child_process';
import fs from 'node:fs';
import { join } from 'node:path';
import test from 'node:test';
import { chrome, firefox, safari } from '@crossbind/extension-web-extension';
import { archive, cli } from './exercise.mjs';

const root = import.meta.dirname;
const plain = { root, source: 'page', files: ['manifest.json', 'popup.html', 'popup.js', 'worker.js'] };

test('a project supplies one page to both ZIP targets, then removes a stale asset', () => {
    using temp = fs.mkdtempDisposableSync(join(root, 'project-'));
    const cwd = temp.path;
    const page = join(cwd, 'src');
    fs.mkdirSync(join(page, 'ui'), { recursive: true });
    // Give this consumer only the package's declared files, as an installation would.
    const folder = new URL('.', import.meta.resolve('@crossbind/extension-web-extension'));
    const pkg = JSON.parse(fs.readFileSync(new URL('package.json', folder)));
    const installed = join(cwd, 'node_modules', pkg.name);
    fs.mkdirSync(installed, { recursive: true });
    for (const file of ['package.json', ...pkg.files]) fs.cpSync(new URL(file, folder), join(installed, file), { recursive: true });
    fs.writeFileSync(join(cwd, 'package.json'), JSON.stringify({
        name: 'project-add', version: '1.0.0', private: true, dependencies: { [pkg.name]: pkg.version },
    }));
    const manifest = JSON.parse(fs.readFileSync(join(root, 'page/manifest.json')));
    manifest.action.default_popup = 'ui/index.html';
    manifest.background.service_worker = 'service.js';
    manifest.browser_specific_settings = {
        gecko: { strict_min_version: '140.0', data_collection_permissions: { required: ['technicalAndInteraction'] } },
    };
    fs.writeFileSync(join(page, 'manifest.json'), JSON.stringify(manifest));
    fs.writeFileSync(join(page, 'ui/index.html'), '<script src="main.js"></script>');
    fs.copyFileSync(join(root, 'page/popup.js'), join(page, 'ui/main.js'));
    fs.copyFileSync(join(root, 'page/worker.js'), join(page, 'service.js'));
    fs.writeFileSync(join(page, 'ui/old.txt'), 'Only in the first package');
    fs.writeFileSync(join(page, 'other.key'), 'Never requested');
    for (const include of [true, false]) {
        const files = ['manifest.json', 'ui/index.html', 'ui/main.js', 'service.js', include ? 'ui/old.txt' : 'add.wasm'];
        fs.writeFileSync(join(cwd, 'crossbind.config.mjs'), `
import { chrome, firefox } from '@crossbind/extension-web-extension';
${include ? "import { demoOptions } from '../extension.mjs';" : ''}
const assets = { root: import.meta.dirname, source: 'src', files: ${JSON.stringify(files)} };
const options = ${include ? 'demoOptions({ ...assets, buildAdder: true })' : 'assets'};
export default {
    page: 'chrome', platforms: ['wasm'], output: ['chrome', 'firefox'],
    extensions: [chrome(options), firefox({ id: 'test@project.invalid', ...options })],
};
`);
        const env = include ? process.env : { ...process.env, WASM_CXX: join(cwd, 'no-compiler') };
        execFileSync(process.execPath, [cli, 'build'], { cwd, timeout: 30000, env });
        for (const name of ['chrome', 'firefox']) {
            const packed = archive(cwd, 'dist/' + name + '.zip');
            assert.deepEqual(packed.names, [...files, ...(include ? ['add.wasm'] : [])].sort());
            assert.equal(fs.existsSync(join(cwd, 'dist', name, 'ui/old.txt')), include);
            const output = JSON.parse(packed.read('manifest.json'));
            assert.deepEqual(output.background, name === 'chrome' ? { service_worker: 'service.js' } : { scripts: ['service.js'] });
            assert.equal(output.action.default_popup, 'ui/index.html');
            if (name === 'firefox') {
                assert.equal(output.browser_specific_settings.gecko.id, 'test@project.invalid');
                assert.equal(output.browser_specific_settings.gecko.strict_min_version, '140.0');
                assert.deepEqual(output.browser_specific_settings.gecko.data_collection_permissions,
                    manifest.browser_specific_settings.gecko.data_collection_permissions);
                const review = archive(cwd, 'dist/firefox-source.zip');
                assert.deepEqual(review.names, [...files, 'BUILD.txt', ...(include ? ['add.cpp'] : [])].sort());
                for (const file of files) assert.deepEqual(review.read(file), packed.read(file));
            }
        }
        if (include) fs.copyFileSync(join(cwd, 'dist/chrome/add.wasm'), join(page, 'add.wasm'));
    }
    const published = fs.readFileSync(join(cwd, 'dist/chrome.zip'));
    fs.writeFileSync(join(page, 'add.wasm'), 'broken');
    assert.throws(() => execFileSync(process.execPath, [cli, 'build'], { cwd, stdio: 'pipe', timeout: 30000 }), /Invalid packaged Wasm/);
    assert.deepEqual(fs.readFileSync(join(cwd, 'dist/chrome.zip')), published);
});

test('the final manifest cannot replace local entry points or weaken CSP', async () => {
    using temp = fs.mkdtempDisposableSync(join(root, 'reject-'));
    for (const [patch, expected] of [
        [{ action: { default_popup: 'https://example.org/' } }, /Missing packaged/],
        [{ background: { service_worker: 'absent.js' } }, /Missing packaged/],
        [{ background: { scripts: ['worker.js'], service_worker: 'worker.js' } }, /one background/],
        [{ background: { scripts: ['worker.js'] } }, /background.service_worker/],
        [{ content_security_policy: { extension_pages: "script-src 'self' 'wasm-unsafe-eval'; connect-src 'self'; worker-src *" } }, /package-only/],
        [{ content_security_policy: { extension_pages: "SCRIPT-SRC *; script-src 'self' 'wasm-unsafe-eval'; connect-src 'self'" } }, /Duplicate CSP/],
    ]) {
        const extension = chrome({ ...plain, prepare(directory, context, manifest) { Object.assign(manifest, patch); } });
        await assert.rejects(extension.outputs.chrome.assemble({ work: temp.path, page: join(root, 'page') }), expected);
    }
    assert.throws(() => chrome({ ...plain, files: ['manifest.json', 'Package.zip'] }), /Reserved/);
    assert.throws(() => firefox({ ...plain, id: '' }), /Gecko/);
    assert.throws(() => safari({ ...plain, name: '../escape' }), /Safari app name/);
    assert.throws(() => safari({ ...plain, name: 'Probe', id: 'dev/escape' }), /bundle identifier/);
});

test('generated resources must pass the page and Wasm checks before packaging', async () => {
    using temp = fs.mkdtempDisposableSync(join(root, 'generated-'));
    for (const [file, expected] of [
        ['../private.txt', /Invalid page path/],
        ['package.zip', /Reserved/],
        ['broken.wasm', /Invalid packaged Wasm/],
    ]) {
        const extension = chrome({
            ...plain,
            prepare(directory) {
                if (file === 'broken.wasm') fs.writeFileSync(join(directory, file), 'broken');
                return { files: [file] };
            },
        });
        await assert.rejects(extension.outputs.chrome.assemble({ work: temp.path, page: join(root, 'page') }), expected);
    }
});
