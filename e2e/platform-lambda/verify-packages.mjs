// CROSSBIND_RUNNER=docker node e2e/platform-lambda/verify-packages.mjs
// Requires the Linux toolchain and both Node 24 images in the local Docker cache.
// --prebuilt <probe-build-folder> <new-output-folder> runs CLI packaging only using project/dist and <arch>/probe.node.
import assert from 'node:assert/strict';
import { execFileSync, spawnSync } from 'node:child_process';
import fs from 'node:fs';
import { join, resolve } from 'node:path';
import { cli } from './build.mjs';
import { images } from './images.mjs';
import { verifyLambda } from './verify.mjs';
import { verifyVercel } from '../platform-vercel/verify.mjs';

const fixture = join(import.meta.dirname, 'fixtures');
const source = join(import.meta.dirname, 'project');
const repo = join(import.meta.dirname, '../..');
const linux = JSON.parse(fs.readFileSync(join(repo, 'extensions/linux/image.json')));
const headers = join(repo, 'core/embind-napi/third_party/node-api-jsi/node-api');
const arches = { arm64: 'aarch64', x64: 'x86_64' };
const prebuilt = process.argv[2] === '--prebuilt';
if (process.argv.length !== (prebuilt ? 5 : 2)) throw new Error('Usage: verify-packages.mjs [--prebuilt <probe-build-folder> <new-output-folder>]');
const root = fs.mkdtempSync(join(fixture, 'runtime-'));
const pkg = join(root, 'node_modules/my-lib');
const dist = join(root, 'dist');

function prepare() {
    if (!prebuilt) execFileSync('docker', ['image', 'inspect', '--format', '{{.Id}}', linux, ...Object.values(images)]);
    fs.cpSync(join(fixture, 'runtime'), root, { recursive: true });
    for (const name of ['src', 'crossbind.cargo.lock', 'prefix.txt', 'serve.mjs']) {
        fs.cpSync(join(source, name), join(root, name), { recursive: true });
    }
    fs.copyFileSync(join(source, 'index.mjs'), join(root, 'application.mjs'));
    const project = JSON.parse(fs.readFileSync(join(source, 'package.json')));
    project.dependencies = { ...project.dependencies, 'my-lib': '1.0.0' };
    fs.writeFileSync(join(root, 'package.json'), JSON.stringify(project));
    fs.cpSync(join(fixture, 'my-lib'), pkg, { recursive: true });

    // A dependency with its own Node-API entry, independent of the project's generated addon.
    for (const [arch, cpu] of Object.entries(arches)) {
        const folder = join(pkg, 'build', arch);
        fs.mkdirSync(folder, { recursive: true });
        if (prebuilt) {
            fs.copyFileSync(resolve(process.argv[3], arch, 'probe.node'), join(folder, 'probe.node'));
            continue;
        }
        execFileSync('docker', [
            'run', '--pull', 'never', '--rm', '--network', 'none', '--read-only', '--tmpfs', '/tmp',
            '-v', headers + ':/headers:ro', '-v', join(fixture, 'my-lib') + ':/source:ro', '-v', folder + ':/out',
            '--entrypoint', '/opt/crossbind/linux/bin/' + cpu + '-linux-gnu-clang++', linux,
            '-shared', '-fPIC', '-I/headers', '/source/probe.cpp', '-o', '/out/probe.node',
        ], { timeout: 60000, stdio: 'inherit' });
    }
}

function build({ arch, output, extra = false } = {}) {
    const args = [cli, 'build', '-p', 'linux'];
    if (arch) args.push('-a', arch);
    if (output) args.push('-o', output);
    const run = spawnSync(process.execPath, args, {
        cwd: root, encoding: 'utf8', maxBuffer: 32 * 1024 * 1024, timeout: 15 * 60_000,
        env: {
            ...process.env, FUNCTION_PROBE_EXTRA: extra ? '1' : '0', FUNCTION_PROBE_PREBUILT: prebuilt ? '1' : '0',
            ...(prebuilt ? { CROSSBIND_RUNNER: 'local' } : {}),
        },
    });
    if (run.error) throw run.error;
    const log = (run.stdout + run.stderr).slice(-3000);
    if (output) {
        assert.ok(run.status > 0, output + ' accepted a missing asset');
        assert.match(log, /info\.json/);
        console.log('PASS', output, 'rejects missing package asset');
    } else assert.equal(run.status, 0, log);
}

function inspect(arch, extra) {
    const task = fs.mkdtempSync(join(root, 'lambda-'));
    const vercel = join(dist, arch, '.vercel/output/functions/api/native.func');
    const expected = ['package.json', 'index.cjs', 'build/' + arch + '/probe.node', 'data/info.json'];
    if (extra) expected.push('data/extra.json');
    try {
        execFileSync('unzip', ['-q', join(dist, 'lambda-linux-' + arch + '.zip'), '-d', task]);
        for (const out of [task, vercel]) {
            const modules = join(out, 'node_modules');
            assert.deepEqual(fs.readdirSync(modules), ['my-lib']);
            const home = join(modules, 'my-lib');
            const files = fs.readdirSync(home, { recursive: true }).filter(name => !fs.lstatSync(join(home, name)).isDirectory());
            assert.deepEqual(files.sort(), expected.sort());
            for (const name of files) {
                assert.ok(fs.lstatSync(join(home, name)).isFile());
                assert.ok(fs.readFileSync(join(pkg, name)).equals(fs.readFileSync(join(home, name))), 'Stale ' + join(home, name));
            }
        }
    } finally {
        fs.rmSync(task, { recursive: true, force: true });
    }
}

try {
    prepare();
    build({ extra: true });
    for (const arch of Object.keys(arches)) inspect(arch, true);
    if (prebuilt) {
        const out = resolve(process.argv[4]);
        fs.mkdirSync(out);
        fs.cpSync(dist, out, { recursive: true });
        console.log('PASS arm64 and x64 package contents, runtime checks pending at', out);
    } else {
        verifyLambda(dist, 'npm=42✓');
        verifyVercel(dist, 'npm=42✓');
    }

    // Keep the CLI target selection identical before and after editing only the staged dependency.
    build({ arch: 'arm64', extra: true });
    inspect('arm64', true);
    const info = join(pkg, 'data/info.json');
    fs.writeFileSync(info, '{ "label": "new=" }\n');
    build({ arch: 'arm64', extra: true });
    inspect('arm64', true);
    console.log('PASS package-only data edit in both outputs');
    fs.unlinkSync(join(pkg, 'data/extra.json'));
    build({ arch: 'arm64' });
    inspect('arm64', false);
    console.log('PASS removed package file omitted from both outputs');
    fs.unlinkSync(info);
    for (const output of ['lambda', 'vercel']) build({ arch: 'arm64', output });
} finally {
    fs.rmSync(root, { recursive: true, force: true });
}
