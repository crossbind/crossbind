import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { createRequire } from 'node:module';
import { runInNewContext } from 'node:vm';
import { isMainThread, parentPort, workerData } from 'node:worker_threads';
import { name } from '../backend-nodejs-native/addon.mjs';

// A virtual workspace deliberately has no local file path or Node modules.
export async function exercise(script, { wasm, loader } = {}) {
    const commands = new Map();
    const subscriptions = [];
    const uri = { scheme: 'memory', path: '/input.txt' };
    const window = { showInformationMessage(text) { this.message = text; } };
    let input;
    const vscode = {
        window,
        Uri: { joinPath: (root, file) => root + '/' + file },
        workspace: { fs: { async readFile(file) {
            if (file === 'extension:/bundle/add.wasm' && wasm) return wasm;
            if (file !== uri || input == null) throw new Error('File unavailable: ' + file);
            return new TextEncoder().encode(input);
        } } },
        commands: { registerCommand(id, run) {
            assert.equal(commands.has(id), false);
            commands.set(id, run);
            return { dispose: () => commands.delete(id) };
        } },
    };
    const exports = {};
    runInNewContext(script, { exports, TextDecoder, require(id) {
        if (id === 'vscode') return vscode;
        if (loader && id === `./${name}.native.cjs`) return loader;
        throw new Error('Unexpected dependency: ' + id);
    } });
    await exports.activate({ extensionUri: 'extension:/bundle', subscriptions });
    const run = commands.get('crossbind.double');
    await assert.rejects(run(), /Open a file/);
    input = '21';
    assert.equal(await run(uri), 42);
    input = undefined;
    window.activeTextEditor = { document: { uri } };
    await assert.rejects(run(), /File unavailable/);
    for (input of ['', '1.2', '2e3', '1073741824', '-1073741825']) await assert.rejects(run(), /i32/);
    const answers = [];
    for (input of ['21\n', '-1073741824', '1073741823']) {
        const result = await run();
        assert.equal(window.message, `Double of ${input.trim()} = ${result}`);
        answers.push(result);
    }
    subscriptions.forEach(item => item.dispose());
    assert.equal(commands.size, 0);
    return answers;
}

if (!isMainThread && workerData?.web) {
    parentPort.postMessage(await exercise(workerData.web, { wasm: workerData.wasm }));
} else if (import.meta.main) {
    const installed = process.argv[2];
    const loader = createRequire(installed)('./' + name + '.native.cjs');
    assert.deepEqual(await exercise(readFileSync(installed, 'utf8'), { loader }), [42, -2147483648, 2147483646]);
    console.log('PASS installed VSIX with Electron ' + process.versions.electron + ' and Node ' + process.version);
}
