// Exercise the browser loader and the actual C++ binding without a headset or GPU.
import assert from 'node:assert/strict';
import fs from 'node:fs/promises';
import vm from 'node:vm';
import { Box, Scene } from '@crossbind/extension-xr';
import { bars, ripple } from '../src/ripple.js';

async function devAssets() {
    const { createServer } = await import('vite');
    const server = await createServer({ server: { host: '127.0.0.1', port: 0, hmr: false } });
    try {
        await server.listen();
        const base = 'http://127.0.0.1:' + server.httpServer.address().port;
        const get = async path => {
            const response = await fetch(base + path);
            assert.ok(response.ok, path + ' returned ' + response.status);
            return response;
        };
        // Vite learns which headers to link as it transforms the imports.
        for (const path of ['/src/main.js', '/src/react.jsx', '/src/vanilla.js', '/src/native/wave.h?import']) {
            await (await get(path)).text();
        }
        const js = await (await get('/crossbind.js')).text();
        return [js, await (await get('/crossbind.wasm')).arrayBuffer()];
    } finally {
        await server.close();
    }
}

const [js, bytes] = process.argv[2] === 'dev'
    ? await devAssets()
    : await Promise.all([fs.readFile('dist/crossbind.js', 'utf8'), fs.readFile('dist/crossbind.wasm')]);

const scope = {
    URL, WebAssembly, TextEncoder, TextDecoder, console, performance, setTimeout, clearTimeout, crypto,
    document: { baseURI: 'https://example.test/' },
};
scope.window = scope.self = scope;
vm.runInNewContext(js, scope);
const wasm = await WebAssembly.compile(bytes);
const { Wave } = await scope.Crossbind.initNative({ useWorker: false, getWasmFunction: () => wasm });
const scene = new Scene().add(...bars.map(bar => new Box(bar)));
const wave = ripple(Wave, true);
const center = Math.floor(bars.length / 2);
const node = scene.get(bars[center].id);
wave.frame(0, scene);
const resting = node.position[1];
wave.pluck(center);
wave.frame(100, scene);
assert.ok(node.position[1] > resting + 0.5);
wave.frame(1100, scene);
assert.ok(node.position[1] < resting);
wave.frame(9100, scene);
assert.equal(node.position[1], resting);
console.log('Ripple moved the scene with the Wasm module.');
