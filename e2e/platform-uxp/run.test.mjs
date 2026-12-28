import assert from 'node:assert/strict';
import { execFileSync } from 'node:child_process';
import fs from 'node:fs';
import { createRequire } from 'node:module';
import { join } from 'node:path';
import test from 'node:test';
import { runInNewContext } from 'node:vm';

const mac = process.platform === 'darwin' && ['arm64', 'x64'].includes(process.arch);

test('the command uses the CLI-built Node test addon and an SDK failure leaves that addon intact', { skip: !mac }, () => {
    using project = fs.mkdtempDisposableSync(join(import.meta.dirname, 'probe-'));
    const cwd = join(project.path, 'platform-uxp');
    const files = ['run.mjs', 'crossbind.config.mjs', 'plugin', 'addon.cpp', 'cpp.cpp', 'boundary.hpp', 'cleanup.hpp'];
    for (const file of [...files, '../platform-abi/producer.cpp', '../platform-abi/host/probe.h', '../platform-abi/producer.rs']) {
        fs.cpSync(join(import.meta.dirname, file), join(cwd, file), { recursive: true });
    }

    const run = (...args) => execFileSync(process.execPath, ['run.mjs', ...args], {
        cwd, encoding: 'utf8', timeout: 130000, stdio: 'pipe',
        env: { ...process.env, CROSSBIND_RUNNER: 'local', UXP_HYBRID_SDK: '' },
    });
    assert.match(run(), /PASS Node-API boundary for C\+\+ and Rust/);
    const output = join(cwd, 'dist/crossbind.node');
    const original = fs.readFileSync(output);

    // Exercise the checked-in command with a local registration stub. Only Node loads the test binary.
    const plugin = createRequire(join(cwd, 'plugin/main.js'));
    const manifest = plugin('./manifest.json');
    const calls = [];
    let commands;
    runInNewContext(fs.readFileSync(join(cwd, 'plugin/main.js'), 'utf8'), {
        require(id) {
            if (id === 'uxp') return { entrypoints: { setup: entry => { commands = entry.commands; } } };
            if (id === manifest.addon.name) return plugin(output);
            assert.equal(id, './check.js');
            return plugin(id);
        },
        console: { log: (...args) => calls.push(args) },
    });
    assert.deepEqual(Object.keys(commands), [manifest.entrypoints[0].id]);
    commands.checkNative();
    assert.deepEqual(calls, [['Crossbind C++ and Rust', { cpp: '42 İzmir\0🌊', rust: '42 İzmir\0🌊' }]]);

    assert.throws(() => run('--build'), /UXP_HYBRID_SDK/);
    assert.deepEqual(fs.readdirSync(join(cwd, 'dist')), ['crossbind.node']);
    assert.deepEqual(fs.readFileSync(output), original);
});
