import assert from 'node:assert/strict';
import { execFileSync } from 'node:child_process';
import fs from 'node:fs';
import { join } from 'node:path';
import test from 'node:test';
import { chrome, firefox, safari } from '@crossbind/extension-web-extension';

const policy = "script-src 'self' 'wasm-unsafe-eval'; connect-src 'self'; object-src 'none';";
const worker = 'scripts/answer.js';
const popup = 'panel/index.html';
const wasm = 'scripts/answer.wasm';
const geckoId = '{a8d45363-4321-4126-b844-05ba57b60382}';

function project(t) {
    const root = fs.mkdtempSync(join(import.meta.dirname, 'project-'));
    t.after(() => fs.rmSync(root, { recursive: true, force: true }));
    const source = 'extension assets';
    const page = join(root, source);
    const work = join(root, 'work');
    fs.mkdirSync(work);
    fs.mkdirSync(join(page, 'scripts'), { recursive: true });
    fs.mkdirSync(join(page, 'panel'));
    const manifest = {
        manifest_version: 3, name: 'Answer', version: '1.0.0',
        background: { service_worker: worker },
        action: { default_popup: popup },
        content_security_policy: { extension_pages: policy },
        browser_specific_settings: { gecko: { strict_min_version: '140.0' } },
    };
    fs.writeFileSync(join(page, 'manifest.json'), JSON.stringify(manifest));
    fs.writeFileSync(join(page, popup), '<!doctype html><title>Answer</title>');
    fs.writeFileSync(join(page, worker), 'const url = chrome.runtime.getURL("scripts/answer.wasm");');
    // (module (func (export "answer") (result i32) i32.const 42))
    fs.writeFileSync(join(page, wasm), Buffer.from('0061736d010000000105016000017f03020100070a0106616e7377657200000a06010400412a0b', 'hex'));
    fs.writeFileSync(join(page, 'private.txt'), 'not for distribution');
    return { options: { root, source, files: ['manifest.json', worker, popup, wasm] }, page, work, manifest };
}

function archive(work, name) {
    const read = (...args) => execFileSync('unzip', args, { cwd: work, env: { PATH: process.env.PATH } });
    return {
        names: read('-Z1', name).toString().trim().split(/\r?\n/).sort(),
        member: file => read('-p', name, file),
    };
}

test('the same nested page gives Chrome a worker and Firefox a reviewable event page', async t => {
    const { options, work, manifest } = project(t);
    const page = join(work, 'page');
    const chromium = chrome(options);
    const dataCollection = { required: ['none'] };
    const gecko = firefox({ ...options, id: geckoId, dataCollection });
    assert.deepEqual([chromium.name, gecko.name], ['chrome', 'firefox']);
    await chromium.integration.wrap({ page: { into: () => page, written: dir => assert.equal(dir, page) } });
    assert.equal(fs.existsSync(join(page, 'private.txt')), false);
    const run = ([tool, ...args], { in: cwd, env }) => {
        assert.equal(tool, 'zip');
        // A user's zip defaults must not silently drop selected scripts.
        execFileSync(tool, args, { cwd, env: { ...process.env, ZIPOPT: '-x scripts/*', ...env } });
    };
    for (const extension of [chromium, gecko]) {
        const name = extension.name;
        await extension.outputs[name].assemble({ page, work, run });
        const packed = archive(work, name + '.zip');
        assert.deepEqual(packed.names, [...options.files].sort());
        const shipped = JSON.parse(packed.member('manifest.json'));
        assert.equal(shipped.action.default_popup, popup);
        const module = new WebAssembly.Module(packed.member(wasm));
        assert.equal(new WebAssembly.Instance(module).exports.answer(), 42);
        if (name === 'chrome') {
            assert.deepEqual(shipped.background, { service_worker: worker });
        } else {
            assert.deepEqual(shipped.background, { scripts: [worker] });
            assert.deepEqual(shipped.browser_specific_settings.gecko, {
                id: geckoId, strict_min_version: '140.0', data_collection_permissions: dataCollection,
            });
            const review = archive(work, 'firefox-source.zip');
            assert.deepEqual(review.names, [...options.files, 'BUILD.txt'].sort());
            for (const file of packed.names) assert.deepEqual(review.member(file), packed.member(file));
        }
    }
    assert.deepEqual(JSON.parse(fs.readFileSync(join(page, 'manifest.json'))), manifest);
});

test('Firefox keeps module imports enabled in both the installable and review manifests', async t => {
    const { options, work, page, manifest } = project(t);
    manifest.background.type = 'module';
    fs.writeFileSync(join(page, 'manifest.json'), JSON.stringify(manifest));
    const script = 'import { answer } from "./math.js"; answer();';
    fs.writeFileSync(join(page, worker), script);
    fs.writeFileSync(join(page, 'scripts/math.js'), 'export function answer() { return 42; }');
    const { assemble } = firefox({ ...options, id: geckoId, files: [...options.files, 'scripts/math.js'] }).outputs.firefox;
    const run = ([tool, ...args], { in: cwd, env }) => execFileSync(tool, args, { cwd, env: { ...process.env, ...env } });
    await assemble({ page, work, run });
    for (const name of ['firefox.zip', 'firefox-source.zip']) {
        const packed = archive(work, name);
        assert.deepEqual(JSON.parse(packed.member('manifest.json')).background, { scripts: [worker], type: 'module' });
        assert.equal(packed.member(worker).toString(), script);
    }
});

test('a preparation hook cannot publish undeclared files in unpacked extensions or Safari apps', async t => {
    const { options, work, page } = project(t);
    const prepare = directory => fs.writeFileSync(join(directory, 'scripts/private.txt'), 'build notes');
    fs.writeFileSync(join(options.root, 'app.png'), 'must not reach the icon check');
    for (const { outputs, name } of [
        chrome({ ...options, prepare }),
        firefox({ ...options, prepare, id: geckoId }),
        safari({ ...options, prepare, name: 'Answer', id: 'dev.example.answer', icon: 'app.png' }),
    ]) {
        const run = () => assert.fail('Unexpected packaging command');
        await assert.rejects(outputs[name].assemble({ page, work, run }), /Unexpected extension file: scripts\/private\.txt/);
    }
});

test('selection rejects paths outside the source and names that collide on case-insensitive hosts', async t => {
    const { options, page, work } = project(t);
    for (const [extra, reason] of [
        ['../draft.txt', /Invalid page path/],
        ['scripts\\other.js', /Invalid page path/],
        ['scripts/Answer.js', /Duplicate page path/],
        ['scripts/missing.js', /Missing or unsafe page file/],
    ]) {
        const { assemble } = chrome({ ...options, source: page, files: [...options.files, extra] }).outputs.chrome;
        await assert.rejects(assemble({ page, work }), reason);
    }
});

test('a manifest entry must be selected even if it exists on disk', async t => {
    const { options, page, work } = project(t);
    const omit = name => ({ ...options, files: options.files.filter(file => file !== name) });
    for (const [extension, omitted] of [[chrome(omit(popup)), popup], [firefox({ ...omit(worker), id: geckoId }), worker]]) {
        await assert.rejects(extension.outputs[extension.name].assemble({ page, work }), error =>
            error.message.includes('Missing packaged') && error.message.includes(omitted));
    }
});

test('invalid Wasm or a second CSP rule cannot reach the archiver', async t => {
    const { options, page, work, manifest } = project(t);
    const { assemble } = chrome(options).outputs.chrome;
    const build = () => assemble({ page, work, run: () => assert.fail('Unexpected packaging command') });
    for (const [extra, reason] of [
        [" SCRIPT-SRC 'self';", /Duplicate CSP/],
        [" script-src-elem 'self' https:;", /package-only/],
        [' worker-src *;', /package-only/],
    ]) {
        manifest.content_security_policy.extension_pages = policy + extra;
        fs.writeFileSync(join(page, 'manifest.json'), JSON.stringify(manifest));
        await assert.rejects(build, reason);
    }
    manifest.content_security_policy.extension_pages = policy;
    fs.writeFileSync(join(page, 'manifest.json'), JSON.stringify(manifest));
    fs.writeFileSync(join(page, wasm), 'incomplete module');
    await assert.rejects(build, /Invalid packaged Wasm.*answer\.wasm/);
});

test('configuration rejects missing manifests, archive name collisions and invalid Gecko IDs', t => {
    const { options } = project(t);
    assert.throws(() => chrome({ ...options, files: [worker, popup] }), /manifest\.json/);
    assert.throws(() => firefox({ ...options, id: geckoId, files: [...options.files, 'Build.TXT'] }), /Reserved/);
    assert.throws(() => firefox({ ...options, id: 'not an id' }), /Gecko/);
});

test('Safari validates app metadata and icon ownership before invoking Apple tools', async t => {
    const { options, page, work } = project(t);
    const app = { ...options, name: 'Answer', id: 'dev.example.answer', icon: 'app.png' };
    fs.writeFileSync(join(options.root, app.icon), 'not a PNG');
    assert.throws(() => safari(), /Safari app name/);
    assert.throws(() => safari({ ...app, name: '../Answer' }), /Safari app name/);
    assert.throws(() => safari({ ...app, id: 'example/answer' }), /Safari bundle identifier/);
    assert.throws(() => safari({ ...app, root: undefined }), /absolute extension project root/);
    assert.throws(() => safari({ ...app, icon: 'missing.png' }), /Safari icon/);
    assert.throws(() => safari({ ...app, files: [...app.files, 'Icon.PNG'] }), /Reserved Safari/);
    const output = safari(app).outputs.safari;
    assert.ok(output.forms.wasm.includes('safari-macos') && output.forms.wasm.includes('safari-ios'));
    await assert.rejects(output.assemble({ page, work, run: () => assert.fail('Unexpected Apple tool') }),
        process.platform === 'darwin' ? /PNG/ : /Xcode on macOS/);
});
