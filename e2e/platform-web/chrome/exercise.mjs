import assert from 'node:assert/strict';
import { execFileSync } from 'node:child_process';
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { runInNewContext } from 'node:vm';

const pkg = new URL(import.meta.resolve('crossbind/package.json'));
export const cli = fileURLToPath(new URL(JSON.parse(fs.readFileSync(pkg, 'utf8')).bin.crossbind, pkg));

export function archive(cwd, file) {
    const unzip = (...args) => execFileSync('unzip', args, { cwd });
    return {
        names: unzip('-Z1', file).toString().trim().split(/\r?\n/).sort(),
        read: name => unzip('-p', file, name),
    };
}

// A new realm for every background start. No access to a DOM, network or local files.
function start(api, script, wasm) {
    const origin = api === 'browser' ? 'moz-extension://offline/' : 'chrome-extension://offline/';
    let receive;
    const runtime = {
        getURL: name => origin + name,
        onMessage: { addListener(listener) { receive = listener; } },
        sendMessage: message => new Promise(resolve => {
            const pending = receive(message, {}, resolve);
            if (!pending) resolve();
        }),
    };
    runInNewContext(script, {
        [api]: { runtime },
        fetch(url) {
            assert.equal(url, origin + 'add.wasm');
            return wasm ? new Response(wasm) : new Response(null, { status: 404 });
        },
    });
    return runtime;
}

export async function exercise(cwd, name) {
    execFileSync(process.execPath, [cli, 'build'], { cwd, timeout: 20000 });
    const bindings = process.env.EXTENSION_BINDINGS === '1';
    const dist = bindings ? 'dist/offline' : 'dist';
    const { names, read } = archive(cwd, dist + '/' + name + '.zip');
    const files = ['add.wasm', 'manifest.json', 'popup.html', 'popup.js', 'worker.js'];
    if (bindings) files.push('bindings.js', 'bindings/crossbind.js', 'bindings/crossbind.wasm');
    assert.deepEqual(names, files.sort());
    for (const file of files) {
        const packed = read(file);
        assert.deepEqual(packed, fs.readFileSync(path.join(cwd, dist, name, file)));
        if (file.startsWith('bindings/')) {
            assert.deepEqual(packed, fs.readFileSync(path.join(cwd, '../bindings/dist/offline', path.basename(file))));
        } else if (file.endsWith('.js') || file.endsWith('.html')) {
            assert.deepEqual(packed, fs.readFileSync(path.join(cwd, '../chrome/page', file)));
        }
    }
    const manifest = JSON.parse(read('manifest.json'));
    assert.equal(manifest.manifest_version, 3);
    assert.match(read(manifest.action.default_popup).toString(), /<script src="popup.js"><\/script>/);
    const api = name === 'firefox' ? 'browser' : 'chrome';
    const script = read('worker.js').toString();
    const wasm = read('add.wasm');
    assert.deepEqual(WebAssembly.Module.imports(new WebAssembly.Module(wasm)), []);
    for (let attempt = 0; attempt < 2; attempt++) {
        const runtime = start(api, script, wasm);
        const output = {};
        await runInNewContext(read('popup.js').toString(), { [api]: { runtime }, document: { querySelector: () => output } });
        assert.equal(output.textContent, 42);
        assert.equal((await runtime.sendMessage({ type: 'add', a: 5, b: 2 })).value, 7);
        assert.match((await runtime.sendMessage({ type: 'add', a: '5', b: 2 })).error, /integers/);
    }
    const missing = await start(api, script).sendMessage({ type: 'add', a: 1, b: 2 });
    assert.match(missing.error, /add\.wasm/);
    return { manifest, names, read, dist, bindings };
}
