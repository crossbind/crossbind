import assert from 'node:assert/strict';
import { execFileSync } from 'node:child_process';
import { resolve } from 'node:path';

// Reuse the host build in both runtimes. Each child must reach its exit handler
// and finish cleanly before the next process loads the same addon.
const cwd = resolve(import.meta.dirname, '..');
for (const runtime of ['node', 'bun']) {
    const command = runtime === 'node' ? process.execPath : 'bun';
    const args = runtime === 'node' ? ['e2e/direct.mjs'] : ['run', 'e2e/direct.mjs'];
    for (const exit of ['natural', 'explicit']) {
        const out = execFileSync(command, [...args, exit], { cwd, encoding: 'utf8', timeout: 30000 });
        assert.equal(out.trim(), `ok: ${runtime} native ${exit} exit`);
        console.log(out.trim());
    }
}

// Bun resolves the same header, local Rust and cargo: imports the Node entry uses.
const output = execFileSync('bun', [
    'run', '--no-install', '--preload', './dist/node/napi.register.mjs', 'src/index.mjs',
], { cwd, encoding: 'utf8', stdio: 'pipe', timeout: 300000 });
const summary = output.match(/^CONFORMANCE (\d+)\/\1\b.*$/m);
assert.ok(summary, output);
console.log('ok: Bun native imports:', summary[0]);
