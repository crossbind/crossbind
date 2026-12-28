// node e2e/platform-vercel/verify.mjs after building the Linux conformance addons.
// Run only the output in plain Node 24 on Linux, bypassing the image's Lambda launcher.
import { execFileSync } from 'node:child_process';
import { join } from 'node:path';
import { build } from '../platform-lambda/build.mjs';
import { images } from '../platform-lambda/images.mjs';

async function verify(prefix) {
    const { default: assert } = await import('node:assert/strict');
    const { readFileSync } = await import('node:fs');
    const { createServer } = await import('node:http');
    const root = './functions/api/native.func/';
    const config = JSON.parse(readFileSync(root + '.vc-config.json', 'utf8'));
    assert.equal(config.architecture, process.arch === 'x64' ? 'x86_64' : 'arm64');
    assert.equal(config.runtime, 'nodejs' + process.versions.node.split('.')[0] + '.x');
    const { default: serve } = await import(root + config.handler);
    const server = createServer(serve);
    await new Promise((ready, reject) => server.once('error', reject).listen(0, '127.0.0.1', ready));
    try {
        const endpoint = 'http://127.0.0.1:' + server.address().port + '/api/native';
        await Promise.all(Array.from({ length: 16 }, async (_, i) => {
            const query = new URLSearchParams({ message: 'Eşzamanlı ' + i, value: String(i - 8), minimumNode: '24.0.0' });
            const response = await fetch(endpoint + '?' + query);
            assert.equal(response.status, 200);
            assert.deepEqual(await response.json(), { echo: prefix + 'Eşzamanlı ' + i, doubled: (i - 8) * 2 });
        }));
        assert.equal((await fetch(endpoint + '?message=bad&value=1073741824')).status, 400);
        assert.equal((await fetch(endpoint, { method: 'POST' })).status, 405);
        console.log('PASS Vercel output on Linux', process.arch, process.version, '16 concurrent native requests, invalid input and method');
    } finally {
        server.close();
    }
}

export function verifyVercel(dist, prefix = '') {
    for (const [arch, cpu] of [['arm64', 'arm64'], ['x64', 'amd64']]) {
        const output = join(dist, arch, '.vercel', 'output');
        execFileSync('docker', ['run', '--rm', '--network', 'none', '--read-only', '--platform', 'linux/' + cpu,
            '-v', output + ':/output:ro', '-w', '/output', '--entrypoint', '/var/lang/bin/node', images[cpu],
            '--input-type=module', '-e', `await (${verify})(${JSON.stringify(prefix)});`], { stdio: 'inherit', timeout: 60000 });
    }
}

if (import.meta.main) {
    build(import.meta.dirname);
    verifyVercel(join(import.meta.dirname, 'dist'));
}
