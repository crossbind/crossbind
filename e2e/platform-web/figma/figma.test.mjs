import assert from 'node:assert/strict';
import { execFileSync, spawnSync } from 'node:child_process';
import fs from 'node:fs';
import path from 'node:path';
import { before, test } from 'node:test';
import { fileURLToPath } from 'node:url';
import { runInNewContext } from 'node:vm';
import { parseHTML } from 'linkedom';
import config from './crossbind.config.mjs';

let code, html;
const pkg = new URL(import.meta.resolve('crossbind/package.json'));
const cli = fileURLToPath(new URL(JSON.parse(fs.readFileSync(pkg)).bin.crossbind, pkg));
before(() => {
    execFileSync(process.execPath, [cli, 'build', '-o', 'figma'], { cwd: import.meta.dirname, timeout: 20000 });
    const dir = new URL('./dist/figma/', import.meta.url);
    assert.deepEqual(fs.readdirSync(dir).sort(), ['code.js', 'manifest.json', 'ui.html']);
    const manifest = JSON.parse(fs.readFileSync(new URL('manifest.json', dir)));
    assert.deepEqual(manifest.networkAccess.allowedDomains, ['none']);
    code = fs.readFileSync(new URL(manifest.main, dir), 'utf8');
    html = fs.readFileSync(new URL(manifest.ui, dir), 'utf8');
});

test('a directory supplied as WASM_CXX leaves the last working UI intact', () => {
    const result = spawnSync(process.execPath, [cli, 'build', '-o', 'figma'], {
        cwd: import.meta.dirname, encoding: 'utf8', timeout: 20000, env: { ...process.env, WASM_CXX: import.meta.dirname },
    });
    assert.equal(result.status, 1);
    assert.match(result.stderr, /WASM_CXX.*clang\+\+.*wasm-ld/);
    assert.equal(fs.readFileSync(new URL('./dist/figma/ui.html', import.meta.url), 'utf8'), html);
});

// The sandbox has no Wasm. Only the isolated UI frame can run C++.
function start(wasm = true, ui = html) {
    const requests = [], notices = [];
    const buttons = {};
    const window = {};
    const parent = { postMessage({ pluginMessage }, target) {
        assert.equal(target, '*');
        figma.ui.onmessage(structuredClone(pluginMessage));
    } };
    const figma = {
        currentPage: { selection: [] },
        ui: { postMessage: data => requests.push(structuredClone(data)) },
        notify: message => notices.push(message),
        on(event, handler) { assert.equal(event, 'close'); this.stop = handler; },
        closePlugin() { this.closed = true; this.stop(); },
        showUI(text) {
            const { document } = parseHTML(text);
            const scripts = document.querySelectorAll('script');
            assert.equal(scripts.length, 1, 'Expected one Figma UI script');
            assert.ok(!scripts[0].hasAttribute('src'), 'The offline UI script must be inline');
            for (const button of document.querySelectorAll('button[id]')) buttons[button.id] = button;
            runInNewContext(scripts[0].textContent, { window, parent, document }, {
                contextCodeGeneration: { wasm },
            });
        },
    };
    runInNewContext(code, { figma, __html__: ui, WebAssembly: undefined });
    const deliver = (pluginMessage, source = parent) => window.onmessage({ source, data: { pluginMessage } });
    return { figma, buttons, requests, notices, deliver };
}

test('the UI runs the inline script with mixed-case tags and ignores commented markup', () => {
    const ui = html.replace('</script>', '</ScRiPt>').replace('<script>', '<!-- <script>ignored</script> --><SCRIPT>');
    const { buttons, requests, notices, deliver } = start(true, ui);
    buttons.count.onclick();
    deliver(requests[0]);
    assert.deepEqual(notices, ['Selected rectangles and ellipses: 0']);
});

test('the offline UI requires exactly one inline script', () => {
    assert.throws(() => start(true, '<script src="ui.js"></script>'), /must be inline/);
    assert.throws(() => start(true, '<script></script><script></script>'), /Expected one Figma UI script/);
});

test('two shape counts can finish out of order, once per request', () => {
    const { figma, buttons, requests, notices, deliver } = start();
    figma.currentPage.selection = [...Array(17).fill({ type: 'ELLIPSE' }), ...Array(25).fill({ type: 'RECTANGLE' }), { type: 'TEXT' }];
    buttons.count.onclick();
    figma.currentPage.selection = [{ type: 'ELLIPSE' }];
    buttons.count.onclick();
    const [first, second] = requests;
    assert.notEqual(first.id, second.id);
    deliver(second);
    deliver(first);
    deliver(first);
    assert.deepEqual(notices, ['Selected rectangles and ellipses: 1', 'Selected rectangles and ellipses: 42']);
});

test('invalid or stale messages cannot consume requests and closing discards pending results', () => {
    const { figma, buttons, requests, notices, deliver } = start();
    buttons.count.onclick();
    const request = requests[0];
    for (const bad of [null, { type: 'result', id: request.id, value: '3' }, { type: 'result', id: 999, value: 3 }]) {
        figma.ui.onmessage(bad);
    }
    deliver(request, {});
    deliver({ ...request, id: '1' });
    assert.deepEqual(notices, []);
    deliver({ ...request, a: '3' });
    assert.deepEqual(notices, ['Invalid shape counts.']);
    buttons.count.onclick();
    buttons.close.onclick();
    assert.equal(figma.closed, true);
    deliver(requests[1]);
    buttons.count.onclick();
    assert.equal(requests.length, 2);
    assert.equal(notices.length, 1);
});

test('a frame that cannot compile Wasm reports the error to the sandbox', () => {
    const { buttons, requests, notices, deliver } = start(false);
    buttons.count.onclick();
    deliver(requests[0]);
    assert.match(notices[0], /Wasm/);
});

test('assembly fails before compiling when the UI cannot embed the Wasm module', async t => {
    const work = fs.mkdtempSync(path.join(import.meta.dirname, 'fixture-'));
    t.after(() => fs.rmSync(work, { recursive: true, force: true }));
    const page = path.join(work, 'page');
    fs.cpSync(path.join(import.meta.dirname, 'page'), page, { recursive: true });
    fs.writeFileSync(path.join(page, 'ui.html'), '<p>No script</p>');
    await assert.rejects(config.extensions[0].outputs.figma.assemble({ page, work }), /Missing Wasm slot/);
});
