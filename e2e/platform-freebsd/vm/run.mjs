// --native builds from source inside FreeBSD using Docker and bsdtar. SWIG comes from the workspace or a pinned archive.
// Add --pinned-bridge to test the npm archive even when the workspace has built bridge tools.
// --direct uses xorriso, timeout and qemu-system-x86_64 on PATH and FREEBSD_VM_OVMF pointing to OVMF.fd.
// Omit --native to run the outputs of build.mjs --cross and the Rust ABI built with host LLVM and Rust.
import assert from 'node:assert/strict';
import { execFileSync, spawn } from 'node:child_process';
import { once } from 'node:events';
import { copyFileSync, existsSync, mkdirSync, mkdtempSync, readFileSync, rmSync } from 'node:fs';
import { delimiter, join, resolve } from 'node:path';
import { download } from 'crossbind/kit';
import { cargoTripleFor, rustStdLibsFor } from '../../../extensions/rust/src/cargoTarget.js';
import packages from './packages.json' with { type: 'json' };
import tools from './host-packages.json' with { type: 'json' };
import { checkGuest, stageHost, vmOptions } from './host.mjs';

const { native, pinned, direct } = vmOptions(process.argv.slice(2));
if (direct && !existsSync(process.env.FREEBSD_VM_OVMF ?? '')) throw new Error('--direct requires FREEBSD_VM_OVMF pointing to OVMF.fd.');
const scripts = import.meta.dirname;
const fixture = resolve(scripts, '..');
const work = resolve(fixture, '../../.chatgpt/validation/freebsd-vm');
const sdk = process.env.CROSSBIND_FREEBSD_SYSROOT || resolve(work, '../freebsd/sysroot');
const abi = resolve(fixture, '../platform-abi');
const target = { platform: 'freebsd', arch: 'x64' };
const triple = cargoTripleFor(target);
const dist = ['probe.freebsd-x64', 'probe.native.cjs', 'probe.freebsd-x64.node'];
if (!native && (!existsSync(join(sdk, 'usr/include/sys/param.h')) || dist.some(name => !existsSync(join(fixture, 'dist', name))))) {
    throw new Error('Run node e2e/platform-freebsd/build.mjs --cross before the VM test.');
}

const inputs = join(work, 'inputs');
const fetchFile = async (url, sha256) => (await download(url, { to: inputs, sha256 })).path;
// FreeBSD 14.4 CHECKSUM.SHA256, Rust release manifest, and the FreeBSD 14 amd64 Node 26 package set.
const image = await fetchFile('https://download.freebsd.org/releases/ISO-IMAGES/14.4/FreeBSD-14.4-RELEASE-amd64-bootonly.iso',
    '5a262316dd17badd83dba6355a259341479a5133cb29d54b2585cf20d46292c7');
const rust = await fetchFile('https://static.rust-lang.org/dist/2026-10-15/rust-std-1.99.1-' + triple + '.tar.xz',
    'cd11b574be47094026f0fdb12ab3ae7fdb16acea71143d87c3ccf0208e6c9852');
const scratch = mkdtempSync(join(work, 'guest-'));
const payload = join(scratch, 'payload');
const run = (file, args) => execFileSync(file, args, { cwd: scratch });

function stageCross() {
    const rustc = (...args) => execFileSync('rustc', args, { encoding: 'utf8' }).trim();
    const version = rustc('-vV');
    assert.match(version, /^rustc 1\.99\.1 /);
    const host = version.match(/^host: (.+)$/m)[1];
    const brew = process.arch === 'arm64' ? '/opt/homebrew' : '/usr/local';
    const PATH = [join(brew, 'opt/llvm/bin'), join(rustc('--print', 'sysroot'), 'lib/rustlib', host, 'bin/gcc-ld'), process.env.PATH].join(delimiter);
    const compile = (file, args) => execFileSync(file, args, { cwd: scratch, env: { ...process.env, PATH } });
    mkdirSync(join(payload, 'dist'), { recursive: true });
    for (const name of dist) copyFileSync(join(fixture, 'dist', name), join(payload, 'dist', name));
    copyFileSync(join(fixture, 'verify.mjs'), join(payload, 'verify.mjs'));
    run('bsdtar', ['-xf', rust, '--no-same-owner']);
    const sysroot = 'rust-std-1.99.1-' + triple + '/rust-std-' + triple;
    compile('rustc', ['--target', triple, '--sysroot', sysroot, '--edition=2024', '--crate-type=staticlib', join(abi, 'producer.rs'), '-o', 'libprobe.a']);
    const flags = ['--target=' + triple + '14.4', '--sysroot=' + sdk, '-fuse-ld=lld'];
    compile('clang', [...flags, join(abi, 'host/main.c'), '-o', join(payload, 'abi')]);
    compile('clang', [...flags, '-shared', '-Wl,--no-undefined', '-Wl,--whole-archive', 'libprobe.a', '-Wl,--no-whole-archive',
        ...rustStdLibsFor(target), '-o', join(payload, 'libprobe.so')]);
}

try {
    mkdirSync(payload);
    // No pkg scripts, service configuration, host credentials or guest network.
    for (const [name, digest] of Object.entries(native ? { ...packages, ...tools } : packages)) {
        const pkg = await fetchFile('https://pkg.freebsd.org/FreeBSD:14:amd64/latest/All/Hashed/' + name, digest);
        const files = name.startsWith('node26-') ? ['bin/node'] : name.startsWith('cmake-core-') ? ['bin/cmake', 'share/cmake/Modules'] : ['lib/*.so*'];
        // The CLI uses Unicode regular expressions. FreeBSD's ICU stores its data outside libicudata.so.
        if (native && name.startsWith('icu-')) files.push('share/icu/76.1/icudt76l.dat');
        run('bsdtar', ['-xf', pkg, '--no-same-owner', ...files.map(file => '/usr/local/' + file)]);
    }
    if (native) await stageHost({ fixture, work, scratch, payload, run, fetchFile, abi, triple, rust, pinned });
    else stageCross();

    const tag = 'crossbind-freebsd-test:14.4';
    if (!direct) execFileSync('docker', ['build', '-t', tag, '-'], { input: readFileSync(join(scripts, 'Dockerfile')) });
    const mount = (from, to) => ['--mount', 'type=bind,source=' + from + ',target=' + to + ',readonly'];
    const args = direct ? [join(scripts, 'boot.sh'), image, scripts, join(scratch, 'usr'), payload, scratch] : [
        'run', '--rm', '--network', 'none', '--read-only', '--cap-drop', 'ALL', '--security-opt', 'no-new-privileges',
        '--tmpfs', native ? '/tmp:size=1536m' : '/tmp:size=1g', ...mount(image, '/boot.iso'), ...mount(scripts, '/scripts'),
        ...mount(join(scratch, 'usr'), '/usr-guest'), ...mount(payload, '/probe'),
        tag, 'sh', '/scripts/boot.sh',
    ];
    const guest = spawn(direct ? 'sh' : 'docker', args, { stdio: ['ignore', 'pipe', 'inherit'] });
    let log = '';
    let started = false;
    guest.stdout.setEncoding('utf8').on('data', chunk => {
        log += chunk;
        if (started) process.stdout.write(chunk);
        else if (log.includes('Trying to mount root')) {
            started = true;
            process.stdout.write(log.slice(log.lastIndexOf('Trying to mount root')));
        }
    });
    assert.equal((await once(guest, 'close'))[0], 0, 'FreeBSD VM failed');
    checkGuest(log, { native, pinned });
} finally {
    rmSync(scratch, { recursive: true, force: true });
}
