// Run once with --prepare to cache tools, then rerun offline from a fresh source tree.
// node e2e/platform-fastly/linux/run.mjs arm64 --prepare
// node e2e/platform-fastly/linux/run.mjs x64 --prepare
import { execFileSync } from 'node:child_process';
import { createHash } from 'node:crypto';
import fs from 'node:fs';
import { createRequire } from 'node:module';
import { basename, join, resolve } from 'node:path';
import { cache, hostTool, verifiedArchive } from '../../../extensions/fastly/compile.js';
import sources from '../../../extensions/fastly/sources.json' with { type: 'json' };

const project = resolve(import.meta.dirname, '..');
const repo = resolve(project, '../..');
const linux = join(cache, 'linux');

// macOS pnpm installs omit Linux optional dependencies. Keep the MIT Rollup
// binding beside the Linux tools without changing the workspace installation.
export function rollup(arch, lock) {
    if (!['x64', 'arm64'].includes(arch)) throw new Error('Expected x64 or arm64.');
    const { version } = createRequire(import.meta.resolve('crossbind/package.json'))('rollup/package.json');
    if (!/^\d+\.\d+\.\d+$/.test(version)) throw new Error('Expected a stable Rollup version');
    const name = 'rollup-linux-' + arch + '-gnu';
    const file = name + '-' + version + '.tgz';
    const entry = lock.replaceAll('\r\n', '\n').split("  '@rollup/" + name + '@' + version + "':\n")[1];
    const sha512 = entry?.match(/^ +resolution: \{integrity: sha512-([A-Za-z0-9+/]{86}==)\}/)?.[1];
    if (!sha512) throw new Error('Missing pinned Linux Rollup ' + version + ' in pnpm-lock.yaml');
    return { url: 'https://registry.npmjs.org/@rollup/' + name + '/-/' + file, sha512, license: 'MIT' };
}

export function run(arch, prepare) {
    const binding = rollup(arch, fs.readFileSync(join(repo, 'pnpm-lock.yaml'), 'utf8'));
    const platform = 'linux/' + (arch === 'x64' ? 'amd64' : 'arm64');
    const dockerfile = fs.readFileSync(join(import.meta.dirname, 'Dockerfile'));
    const key = createHash('sha256').update(dockerfile).digest('hex');
    const image = join(linux, arch + '-' + key + '.iid');
    const docker = (args, input) => execFileSync('docker', args, { input, stdio: ['pipe', 'inherit', 'inherit'] });
    if (prepare) {
        fs.mkdirSync(linux, { recursive: true });
        docker(['build', '--platform', platform, '--iidfile', image, '-'], dockerfile);
        execFileSync('cargo', ['fetch', '--locked', '--target', 'wasm32-wasip1'], {
            cwd: project, stdio: 'inherit', env: { ...process.env, CARGO_HOME: join(cache, 'cargo') },
        });
    }
    if (!fs.existsSync(image)) throw new Error('Prepare the Linux tools for ' + arch + ' with --prepare first.');
    const id = fs.readFileSync(image, 'utf8').trim();
    if (!/^sha256:[0-9a-f]{64}$/.test(id)) throw new Error('Invalid Docker image ID');
    const args = ['run', '--rm', '--platform', platform, '--pull', 'never', '--network', 'none', '--read-only',
        // The throwaway Cargo tree is in memory. Bound this build even under CPU emulation.
        '--cpus', '2', '--memory', '3g', '--memory-swap', '3g',
        '--cap-drop', 'ALL', '--security-opt', 'no-new-privileges', '--tmpfs', '/work:exec,mode=1777', '--tmpfs', '/tmp:exec,mode=1777',
        '--user', process.getuid() + ':' + process.getgid(),
        '-e', 'HOME=/tmp/home', '-e', 'NODE_PATH=/work/overrides'];
    const read = (from, to) => args.push('--mount', 'type=bind,readonly,src=' + from + ',dst=' + to);
    const archive = (pin, file, to = file) => {
        if (!prepare && !fs.existsSync(join(cache, file))) throw new Error('Missing offline input ' + file);
        read(verifiedArchive(pin, file), '/archives/' + to);
    };
    archive(binding, basename(binding.url), 'rollup.tgz');
    archive(sources.rustStd, 'rust-std.tar.xz');
    for (const tool of ['fastly', 'viceroy', 'wasiSdk']) {
        const pin = hostTool(tool, 'linux', arch);
        archive(pin, basename(pin.url));
    }
    for (const dir of ['cache', 'index']) read(join(cache, 'cargo/registry', dir), '/registry/' + dir);
    for (const dir of ['package.json', 'core', 'extensions', 'node_modules']) read(join(repo, dir), '/work/' + dir);
    for (const file of ['build.mjs', 'verify.mjs', 'crossbind.config.mjs', 'fastly.toml',
        'Cargo.toml', 'Cargo.lock', 'main.cpp', 'main.rs']) read(join(project, file), '/source/' + file);
    // Snapshot the script before starting. Editing it during a long emulated
    // build must not change what the guest shell reads after compilation.
    const script = fs.readFileSync(join(import.meta.dirname, 'build.sh'), 'utf8');
    const proof = fs.mkdtempSync(join(linux, arch + '-'));
    console.log('Building from source with', id, 'on', platform, 'in a fresh container. Output in', proof);
    docker([...args, '--mount', 'type=bind,src=' + proof + ',dst=/proof', id, '/bin/sh', '-c', script, 'build.sh', arch]);
    return proof;
}

if (import.meta.main) run(process.argv[2], process.argv.includes('--prepare'));
