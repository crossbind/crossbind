import assert from 'node:assert/strict';
import fs from 'node:fs';
import { join } from 'node:path';
import test from 'node:test';
import { runInNewContext } from 'node:vm';
import obsidian from '@crossbind/extension-obsidian';

const manifest = {
    id: 'note-tools', name: 'Note Tools', author: 'Example', description: 'Utilities for notes.',
    version: '1.2.3', minAppVersion: '1.0.0', isDesktopOnly: false,
};
const template = 'module.exports = new Uint8Array([/* crossbind.wasm */]);';
// (module (func (export "answer") (result i32) i32.const 42))
const bytes = Buffer.from('0061736d010000000105016000017f03020100070a0106616e7377657200000a06010400412a0b', 'hex');

function project(t) {
    const root = fs.mkdtempSync(join(import.meta.dirname, 'project-'));
    t.after(() => fs.rmSync(root, { recursive: true, force: true }));
    const source = 'plugin sources';
    const page = join(root, source);
    const work = join(root, 'work');
    fs.mkdirSync(page);
    fs.mkdirSync(work);
    fs.writeFileSync(join(page, 'manifest.json'), JSON.stringify(manifest));
    fs.writeFileSync(join(page, 'main.js'), template);
    fs.writeFileSync(join(page, 'styles.css'), '.notice { color: green; }');
    fs.writeFileSync(join(page, 'private.txt'), 'not selected');
    fs.writeFileSync(join(root, 'native.wasm'), bytes);
    const assemble = options => obsidian({ root, source, ...options }).outputs.obsidian.assemble({ page, work });
    return { root, source, page, work, assemble, folder: join(work, manifest.id) };
}

test('a project embeds its own Wasm, copies selected styles and refreshes the plugin folder', async t => {
    const { root, source, page, work, folder, assemble } = project(t);
    const files = ['manifest.json', 'main.js', 'styles.css'];
    const extension = obsidian({ root, source, files, wasm: 'native.wasm' });
    const stage = join(root, 'stage');
    extension.integration.wrap({ page: {
        into: () => stage,
        written: directory => assert.equal(directory, stage),
    } });
    const output = await extension.outputs.obsidian.assemble({ page: stage, work });
    assert.deepEqual(output, { [manifest.id]: { name: manifest.id, form: 'obsidian' } });
    assert.deepEqual(fs.readdirSync(folder).sort(), [...files].sort());
    const module = {};
    runInNewContext(fs.readFileSync(join(folder, 'main.js'), 'utf8'), { module });
    assert.equal(new WebAssembly.Instance(new WebAssembly.Module(module.exports)).exports.answer(), 42);
    assert.equal(fs.readFileSync(join(page, 'main.js'), 'utf8'), template);

    await assemble({ wasm: async context => {
        assert.equal(context.work, work);
        return new Uint8Array(bytes);
    } });
    assert.deepEqual(fs.readdirSync(folder).sort(), ['main.js', 'manifest.json']);
    const ready = 'module.exports = class Ready {};';
    fs.writeFileSync(join(page, 'main.js'), ready);
    await assemble();
    assert.equal(fs.readFileSync(join(folder, 'main.js'), 'utf8'), ready);
});

test('discovery needs no project files and invalid options fail early', () => {
    assert.equal(obsidian().name, 'obsidian');
    assert.throws(() => obsidian({ root: 'relative' }), /absolute/);
    assert.throws(() => obsidian({ source: '' }), /source directory/);
    assert.throws(() => obsidian({ wasm: null }), /Wasm path/);
    for (const files of [['main.js'], ['manifest.json'], 'main.js']) {
        assert.throws(() => obsidian({ files }), /manifest.json and main.js/);
    }
});

test('the manifest cannot escape the work directory or select reserved names', async t => {
    const { page, work, assemble } = project(t);
    for (const id of ['../plugin', 'a/b', 'App', 'con', 'obsidian-notes', 'note-plugin', 3]) {
        fs.writeFileSync(join(page, 'manifest.json'), JSON.stringify({ ...manifest, id }));
        await assert.rejects(assemble(), /plugin id|page name|field: id/);
    }
    for (const changes of [{ name: '' }, { version: 'v1' }, { isDesktopOnly: 'yes' }]) {
        fs.writeFileSync(join(page, 'manifest.json'), JSON.stringify({ ...manifest, ...changes }));
        await assert.rejects(assemble(), /name|version|isDesktopOnly/);
    }
    assert.deepEqual(fs.readdirSync(work), []);
});

test('the Wasm input must be valid and inside the project', async t => {
    const { root, assemble } = project(t);
    await assert.rejects(assemble({ wasm: '../native.wasm' }), /Invalid page path/);
    await assert.rejects(assemble({ wasm: () => new Uint8Array([1, 2]) }), /Invalid Wasm/);
    await assert.rejects(assemble(), /Wasm/);
    if (process.platform !== 'win32') {
        fs.symlinkSync('native.wasm', join(root, 'link.wasm'));
        await assert.rejects(assemble({ wasm: 'link.wasm' }), /unsafe/);
    }
});
