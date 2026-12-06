import { execFileSync } from 'node:child_process';
import { existsSync } from 'node:fs';
import { join, resolve } from 'node:path';

// Runs the kit's language section on each output this host built: the wasm module and this host's Node-API addon, each
// through the hooks its build writes beside it. Every leg must run the section, so a summary of no check fails.
const RUN_TIMEOUT_MS = 120000;
const CONFORMANCE = /^CONFORMANCE ([1-9]\d*)\/\1\b.*$/m;
const LEGS = [['wasm', 'wasm.register.mjs'], ['Node-API addon', 'napi.register.mjs']];

const root = resolve(import.meta.dirname, '..');
const built = LEGS.filter(([, hooks]) => existsSync(join(root, 'dist', 'node', hooks)));

function fail(message) {
    console.error(`FAIL: ${message}`);
    process.exit(1);
}

if (built.length === 0) fail('nothing is built: run pnpm build, or pnpm build:darwin on a Mac, first');
for (const [label, hooks] of built) {
    let out;
    try {
        out = execFileSync(process.execPath, ['--import', `./dist/node/${hooks}`, 'src/index.mjs'], { cwd: root, encoding: 'utf8', timeout: RUN_TIMEOUT_MS });
    } catch (error) {
        fail(`${label} did not run:\n${error.stdout ?? ''}${error.stderr ?? error.message}`);
    }
    const summary = out.match(CONFORMANCE);
    if (!summary || !out.includes('OK language:function=5')) fail(`${label} failed the language section:\n${out}`);
    console.log(`ok: ${label}: ${summary[0]}`);
}
