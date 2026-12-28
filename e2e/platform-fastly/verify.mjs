// node e2e/platform-fastly/verify.mjs. Serve the core Wasm modules only on loopback.
import assert from 'node:assert/strict';
import { spawn } from 'node:child_process';
import { once } from 'node:events';
import fs from 'node:fs';
import { createServer } from 'node:net';
import { join } from 'node:path';
import { setTimeout as delay } from 'node:timers/promises';
import { checkHandler, cliEnv, prepareServer, tools } from '../../extensions/fastly/compile.js';

const project = process.argv.includes('--cwd') ? process.cwd() : import.meta.dirname;

async function verify(language) {
    const wasm = join(project, 'dist', language + '.wasm');
    checkHandler(fs.readFileSync(wasm));

    const host = '127.0.0.1';
    const probe = createServer().listen(0, host);
    await once(probe, 'listening');
    const address = host + ':' + probe.address().port;
    await new Promise(resolve => probe.close(resolve));
    const url = 'http://' + address;
    const home = fs.mkdtempSync(join(tools, '.profile-'));
    const cli = spawn(join(tools, 'fastly'), [
        'compute', 'serve', '--metadata-disable', '--addr=' + address, '--file=' + wasm,
        '--viceroy-path=' + join(tools, 'viceroy'),
    ], {
        cwd: project, detached: true, stdio: ['ignore', 'pipe', 'pipe'],
        env: cliEnv(home),
    });
    let log = '';
    const closed = once(cli, 'close');
    for (const stream of [cli.stdout, cli.stderr]) stream.on('data', chunk => { log += chunk; });
    try {
        const deadline = Date.now() + 45000;
        while (!log.includes('Listening on ' + url)) {
            if (cli.exitCode !== null || Date.now() > deadline) throw new Error(log || 'Fastly did not start.');
            await delay(50);
        }
        async function check(body, status, expected) {
            const result = await fetch(url, {
                // Viceroy compiles on first use. On an emulated Linux CPU that
                // step may take seconds before the first HTTP response.
                method: body ? 'POST' : 'GET', body, headers: { Connection: 'close' }, redirect: 'error', signal: AbortSignal.timeout(30000),
            });
            const actual = Buffer.from(await result.arrayBuffer());
            assert.equal(result.status, status, actual.toString());
            assert.deepEqual(actual, Buffer.from(expected));
        }
        for (const bytes of [Buffer.alloc(0), Buffer.of(0, 255, 4, 7), Buffer.from(Array.from({ length: 4096 }, (_, i) => i))]) {
            await check(bytes, 200, Buffer.from(bytes).reverse());
        }
        await check(undefined, 405, 'Expected POST');
        await check(Buffer.alloc(4097), 413, 'Body too large');
        console.log('PASS Fastly ' + language + ' empty, binary, 4096 bytes, method and size errors');
    } finally {
        // Fastly launches Viceroy in this dedicated process group. Stop both even if
        // the CLI is still waiting for its HTTP server to drain after SIGINT.
        const stop = signal => {
            if (!cli.pid) return;
            try { process.kill(-cli.pid, signal); }
            catch (error) { if (error.code !== 'ESRCH') throw error; }
        };
        stop('SIGINT');
        const fallback = setTimeout(() => stop('SIGTERM'), 2000);
        await closed;
        clearTimeout(fallback);
        fs.rmSync(home, { recursive: true, force: true });
    }
}

// A second host can verify a relocated dist without access to crossbind or the compiler.
// Viceroy 0.23.0 on Linux arm64 needs glibc 2.38 or later.
if (!process.argv.includes('--serve-only')) (await import('./build.mjs')).build([], project);
prepareServer();
await verify('cpp');
await verify('rust');
