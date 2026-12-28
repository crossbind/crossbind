// CROSSBIND_RUNNER=docker node e2e/platform-lambda/verify-edits.mjs
// Reuse one CLI build cache throughout, with the Linux arm64 toolchain and Node 24 image already present.
import assert from 'node:assert/strict';
import { execFileSync, spawnSync } from 'node:child_process';
import { createHash } from 'node:crypto';
import fs from 'node:fs';
import { basename, join } from 'node:path';
import { cli } from './build.mjs';
import { images } from './images.mjs';

// Only the two packaged functions are visible to this process. No project imports or server are needed.
async function invoke() {
    const { handler } = await import('/lambda/index.mjs');
    const { default: serve } = await import('/vercel/serve.mjs');
    const lambda = await handler({ message: 'hello', value: 21 });
    let vercel;
    await serve({ method: 'GET', url: '/api/native?message=hello&value=21' }, {
        setHeader() {},
        end(body) { vercel = JSON.parse(body); },
    });
    console.log(JSON.stringify({ lambda, vercel }));
}

const source = join(import.meta.dirname, 'project');
// A sibling preserves the fixture's relative extension imports. Never copy its outputs or cache.
const root = fs.mkdtempSync(join(import.meta.dirname, 'edits-'));
const file = name => join(root, name);
const zip = file('dist/lambda-linux-arm64.zip');
const vercel = file('dist/arm64/.vercel/output/functions/api/native.func');
const digest = path => createHash('sha256').update(fs.readFileSync(path)).digest('hex');
const snapshot = () => [digest(zip), ...fs.readdirSync(vercel, { recursive: true }).sort()
    .filter(name => fs.statSync(join(vercel, name)).isFile()).map(name => [name, digest(join(vercel, name))])];

function build(output, missing) {
    const args = [cli, 'build', '-p', 'linux', '-a', 'arm64'];
    if (output) args.push('-o', output);
    // Allow for the Docker compiler lock shared across workspaces.
    const run = spawnSync(process.execPath, args, { cwd: root, encoding: 'utf8', timeout: 15 * 60_000, maxBuffer: 16 * 1024 * 1024 });
    if (run.error) throw run.error;
    const log = (run.stdout + run.stderr).slice(-3000);
    if (!missing) return assert.equal(run.status, 0, log);
    assert.ok(run.status > 0, output + ' accepted a missing ' + missing);
    assert.ok(log.includes(missing), log);
}

function check(label, echo, extra = true) {
    build();
    const task = fs.mkdtempSync(file('task-'));
    try {
        execFileSync('unzip', ['-q', zip, '-d', task]);
        for (const dir of [task, vercel]) {
            const asset = join(dir, 'data/assets/remove.txt');
            if (extra) assert.equal(fs.readFileSync(asset, 'utf8'), 'remove me');
            else assert.equal(fs.existsSync(asset), false, 'Stale file in ' + dir);
        }
        const result = execFileSync('docker', [
            'run', '--pull', 'never', '--rm', '--network', 'none', '--read-only', '--platform', 'linux/arm64',
            '-v', task + ':/lambda:ro', '-v', vercel + ':/vercel:ro', '--entrypoint', '/var/lang/bin/node', images.arm64,
            '--input-type=module', '-e', `await (${invoke})();`,
        ], { timeout: 60000, encoding: 'utf8' });
        const expected = { echo, doubled: 42 };
        assert.deepEqual(JSON.parse(result), { lambda: expected, vercel: expected }, label);
        console.log('PASS Lambda and Vercel arm64', label);
    } finally {
        fs.rmSync(task, { recursive: true, force: true });
    }
}

try {
    fs.cpSync(source, root, { recursive: true, filter: path => !['dist', '.crossbind', 'node_modules'].includes(basename(path)) });
    const config = file('crossbind.config.mjs');
    fs.writeFileSync(config, fs.readFileSync(config, 'utf8').replace('data: {', "data: { assets: 'assets',"));
    fs.mkdirSync(file('assets'));
    fs.writeFileSync(file('assets/remove.txt'), 'remove me');
    fs.renameSync(file('index.mjs'), file('implementation.mjs'));
    const handler = mark => fs.writeFileSync(file('index.mjs'), [
        "import { handler as run } from './implementation.mjs';",
        "export { InputError } from './implementation.mjs';",
        "import { format } from './format.js';",
        `export const handler = event => run({ ...event, message: '${mark}' + format(event.message) });`,
    ].join('\n'));
    const format = mark => fs.writeFileSync(file('format.js'), `export const format = text => '${mark}' + text;`);
    handler('A');
    format('x');
    check('initial packages', '✓Axhello');
    handler('B');
    check('handler edit', '✓Bxhello');
    format('y');
    check('transitive JS edit', '✓Byhello');
    fs.writeFileSync(file('prefix.txt'), 'new\n');
    check('data edit', 'newByhello');
    fs.unlinkSync(file('assets/remove.txt'));
    check('removed data', 'newByhello', false);

    const good = snapshot();
    fs.unlinkSync(file('format.js'));
    for (const output of ['lambda', 'vercel']) {
        build(output, 'format.js');
        assert.deepEqual(snapshot(), good);
        console.log('PASS', output, 'rejects the missing import and preserves the previous packages');
    }
    format('z');
    check('recovery after missing import', 'newBzhello', false);
} finally {
    fs.rmSync(root, { recursive: true, force: true });
}
