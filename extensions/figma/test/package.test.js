import assert from 'node:assert/strict';
import fs from 'node:fs';
import { join } from 'node:path';
import test from 'node:test';
import { runInNewContext } from 'node:vm';
import figma from '@crossbind/extension-figma';

const main = 'sandbox.js';
const ui = 'panel/answer.html';
const template = '<script>new Uint8Array([/* crossbind.wasm */])</script>';
// (module (func (export "answer") (result i32) i32.const 42))
const bytes = Buffer.from('0061736d010000000105016000017f03020100070a0106616e7377657200000a06010400412a0b', 'hex');

function project(t) {
    const root = fs.mkdtempSync(join(import.meta.dirname, 'project-'));
    t.after(() => fs.rmSync(root, { recursive: true, force: true }));
    const source = 'plugin assets';
    const page = join(root, source);
    const work = join(root, 'work');
    fs.mkdirSync(work);
    fs.mkdirSync(join(page, 'panel'), { recursive: true });
    const manifest = { name: 'Answer', api: '1.0.0', id: 'answer', editorType: ['figma'], main, ui };
    fs.writeFileSync(join(page, 'manifest.json'), JSON.stringify(manifest));
    fs.writeFileSync(join(page, main), 'figma.showUI(__html__);');
    fs.writeFileSync(join(page, ui), template);
    fs.writeFileSync(join(page, 'draft.js'), 'private');
    return { options: { root, source, files: ['manifest.json', main, ui] }, work, page, manifest };
}

test('the CLI can discover the default factory before the project exists', () => {
    const extension = figma();
    assert.equal(extension.name, 'figma');
    assert.equal(extension.outputs.figma.runsOn({ platform: 'wasm', arch: 'wasm32', threading: 'st' }), true);
    assert.throws(() => figma({ files: [main, ui] }), /manifest\.json/);
    assert.throws(() => figma({ root: 'relative' }), /absolute/);
    assert.throws(() => figma({ source: '' }), /source directory/);
    assert.throws(() => figma({ wasm: bytes }), /Wasm path/);
});

test('a project-relative module runs in the staged frame and leaves the sandbox and inputs intact', async t => {
    const { options, work, page: source, manifest } = project(t);
    fs.writeFileSync(join(options.root, 'answer.wasm'), bytes);
    const extension = figma({ ...options, wasm: 'answer.wasm' });
    const page = join(work, 'page');
    extension.integration.wrap({ page: { into: () => page, written: dir => assert.equal(dir, page) } });
    const files = await extension.outputs.figma.assemble({ page, work });
    assert.deepEqual(files, { figma: { name: 'figma', form: 'figma' } });
    const output = join(work, 'figma');
    assert.deepEqual(fs.readdirSync(output).sort(), ['manifest.json', 'panel', main]);
    assert.deepEqual(JSON.parse(fs.readFileSync(join(output, 'manifest.json'))), manifest);
    assert.equal(fs.readFileSync(join(output, main), 'utf8'), 'figma.showUI(__html__);');
    const html = fs.readFileSync(join(output, ui), 'utf8');
    const module = new WebAssembly.Module(runInNewContext(html.slice('<script>'.length, -'</script>'.length)));
    assert.equal(new WebAssembly.Instance(module).exports.answer(), 42);
    for (const dir of [page, source]) assert.equal(fs.readFileSync(join(dir, ui), 'utf8'), template);
});

test('the callback receives the assembly context and a finished page needs no callback', async t => {
    const { options, page, work } = project(t);
    const context = { page, work };
    const wasm = async value => {
        assert.equal(value, context);
        return new Uint8Array(bytes);
    };
    await figma({ ...options, wasm }).outputs.figma.assemble(context);
    const ready = template.replace('/* crossbind.wasm */', bytes.join(','));
    assert.equal(fs.readFileSync(join(work, 'figma', ui), 'utf8'), ready);
    fs.writeFileSync(join(page, ui), ready);
    await figma(options).outputs.figma.assemble(context);
    assert.equal(fs.readFileSync(join(work, 'figma', ui), 'utf8'), ready);
});

test('invalid or unselected manifest entries fail before compilation', async t => {
    const { options, page, work, manifest } = project(t);
    const { assemble } = figma({ ...options, wasm: () => assert.fail('Unexpected compilation') }).outputs.figma;
    for (const change of [{ main: 'draft.js' }, { ui: '../outside.html' }, { ui: { dialog: ui } }, { ui: main }, { main: 'manifest.json' }]) {
        fs.writeFileSync(join(page, 'manifest.json'), JSON.stringify({ ...manifest, ...change }));
        await assert.rejects(assemble({ page, work }), /manifest\.main and manifest\.ui/);
    }
    for (const change of [{ name: ' ' }, { api: 1 }]) {
        fs.writeFileSync(join(page, 'manifest.json'), JSON.stringify({ ...manifest, ...change }));
        await assert.rejects(assemble({ page, work }), /Figma manifest\.(name|api)/);
    }
});

test('missing or malformed Wasm and paths outside the project cannot complete the UI', async t => {
    const { options, page, work } = project(t);
    const assemble = wasm => figma({ ...options, wasm }).outputs.figma.assemble({ page, work });
    await assert.rejects(assemble(), /Invalid Wasm module/);
    await assert.rejects(assemble(() => bytes.subarray(0, 3)), /Invalid Wasm module/);
    await assert.rejects(assemble('../other.wasm'), /Invalid page path/);
    await assert.rejects(assemble('absent.wasm'), /Missing or unsafe/);
});
