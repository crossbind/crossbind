import assert from 'node:assert/strict';
import { execFileSync } from 'node:child_process';
import fs from 'node:fs';
import { before, test } from 'node:test';
import { fileURLToPath } from 'node:url';
import { runInNewContext } from 'node:vm';

let code;
before(() => {
    const pkg = new URL(import.meta.resolve('crossbind/package.json'));
    const cli = fileURLToPath(new URL(JSON.parse(fs.readFileSync(pkg)).bin.crossbind, pkg));
    execFileSync(process.execPath, [cli, 'build', '-o', 'obsidian'], { cwd: import.meta.dirname, timeout: 20000 });
    const dir = new URL('./dist/crossbind-file-count/', import.meta.url);
    assert.deepEqual(fs.readdirSync(dir).sort(), ['main.js', 'manifest.json']);
    const manifest = JSON.parse(fs.readFileSync(new URL('manifest.json', dir)));
    assert.equal(manifest.id, 'crossbind-file-count');
    code = fs.readFileSync(new URL('main.js', dir), 'utf8');
});

function vault(wasm = true) {
    const files = [], commands = new Map(), notices = [];
    const module = {};
    class Plugin {
        app = { vault: { getFiles: () => files } };
        cleanups = [];
        register(fn) { this.cleanups.push(fn); }
        addCommand({ id, callback }) {
            assert.ok(!commands.has(id));
            commands.set(id, callback);
            this.register(() => commands.delete(id));
        }
        unload() { this.cleanups.splice(0).forEach(fn => fn()); }
    }
    class Notice {
        constructor(message) { notices.push(message); }
    }
    function require(name) {
        assert.equal(name, 'obsidian');
        return { Plugin, Notice };
    }
    runInNewContext(code, { module, require }, { contextCodeGeneration: { wasm } });
    return { plugin: new module.exports(), files, commands, notices };
}

test('the command counts only notes and canvases, survives reloading and leaves files alone', () => {
    const { plugin, files, commands, notices } = vault();
    plugin.onload();
    const count = commands.get('count-notes-and-canvases');
    count();
    files.push(...Array(41).fill({ extension: 'md' }), { extension: 'canvas' }, { extension: 'png' });
    const before = structuredClone(files);
    count();
    plugin.unload();
    assert.equal(commands.size, 0);
    plugin.onload();
    assert.equal(commands.size, 1);
    count(); // A stale callback from the unloaded plugin must do nothing.
    commands.get('count-notes-and-canvases')();
    plugin.unload();
    assert.deepEqual(notices, ['Notes and canvases: 0', 'Notes and canvases: 42', 'Notes and canvases: 42']);
    assert.deepEqual(files, before);
});

test('if Wasm cannot run, the plugin reports it without registering a broken command', () => {
    const { plugin, commands, notices } = vault(false);
    plugin.onload();
    assert.equal(commands.size, 0);
    assert.match(notices[0], /Wasm/);
});
