// After building the Linux conformance addons, run node e2e/platform-lambda/verify.mjs.
// Only the contents of one fresh ZIP enter each Lambda runtime. No published ports or cloud account.
import assert from 'node:assert/strict';
import { execFileSync } from 'node:child_process';
import fs from 'node:fs';
import { dirname, join } from 'node:path';
import { build } from './build.mjs';
import { images } from './images.mjs';

const docker = (...args) => execFileSync('docker', args, { encoding: 'utf8', timeout: 120000 }).trim();

// Runs inside the isolated container, beside AWS's Runtime Interface Emulator.
async function invoke() {
    const endpoint = 'http://127.0.0.1:8080/2015-03-31/functions/function/invocations';
    for (const event of [{ message: 'İlk', value: 21, minimumNode: '24.0.0' }, { message: 'next', value: -1 }, { message: 'bad', value: 2 ** 30 }]) {
        const response = await fetch(endpoint, { method: 'POST', body: JSON.stringify(event), signal: AbortSignal.timeout(30000) });
        console.log(JSON.stringify(await response.json()));
    }
}

export function verifyLambda(dist, prefix = '') {
    for (const [arch, cpu] of [['arm64', 'arm64'], ['x64', 'amd64']]) {
        const zip = join(dist, 'lambda-linux-' + arch + '.zip');
        const task = fs.mkdtempSync(join(dirname(zip), '.task-'));
        let id;
        try {
            execFileSync('unzip', ['-q', zip, '-d', task]);
            id = docker('run', '--detach', '--rm', '--network', 'none', '--read-only', '--tmpfs', '/tmp',
                '--platform', 'linux/' + cpu, '-v', task + ':/var/task:ro', images[cpu], 'index.handler');
            const output = docker('exec', id, '/var/lang/bin/node', '--input-type=module', '-e', `await (${invoke})();`);
            const replies = output.split('\n').map(line => JSON.parse(line));
            assert.deepEqual(replies[0], { echo: prefix + 'İlk', doubled: 42 });
            assert.deepEqual(replies[1], { echo: prefix + 'next', doubled: -2 });
            assert.match(replies[2].errorMessage, /i32/);
            console.log(`PASS Lambda Node.js 24 ${arch} first call, second call and invalid input`);
        } finally {
            if (id) docker('stop', '--time', '1', id);
            fs.rmSync(task, { recursive: true, force: true });
        }
    }
}

if (import.meta.main) {
    build(import.meta.dirname);
    verifyLambda(join(import.meta.dirname, 'dist'));
}
