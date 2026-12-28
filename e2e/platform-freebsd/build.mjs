// node e2e/platform-freebsd/build.mjs --cross   (Clang, ld.lld, CMake, make and the usual C++ bridge tools)
// Omit --cross on a FreeBSD amd64 host.
import assert from 'node:assert/strict';
import { execFileSync, spawnSync } from 'node:child_process';
import { existsSync, mkdtempSync, readFileSync, renameSync, rmSync } from 'node:fs';
import { delimiter, join, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';
import { download } from 'crossbind/kit';
import { checkProgram } from '../platform-abi/elf.mjs';
import { checkElf } from './project/freebsd.mjs';

const root = import.meta.dirname;
const cwd = join(root, 'project');
const cache = resolve(root, '../../.chatgpt/validation/freebsd');
const env = { ...process.env };

async function sysroot() {
    // Pin from the release's MANIFEST. Keep COPYRIGHT with the extracted SDK, outside the sample's dist.
    const { path } = await download('https://download.freebsd.org/releases/amd64/amd64/14.4-RELEASE/base.txz', {
        to: cache, sha256: '769f60a6eea2938ad6b7943cfbcc17dfaf7d1f7ba59a32b869a00349302df853',
    });
    const sdk = join(cache, 'sysroot');
    if (!existsSync(sdk)) {
        const stage = mkdtempSync(join(cache, 'unpack-'));
        try {
            execFileSync('tar', ['--no-same-owner', '--no-same-permissions', '-xJf', path, '-C', stage,
                './usr/include', './usr/lib', './lib', './libexec/ld-elf.so.1', './COPYRIGHT']);
            renameSync(stage, sdk);
        } finally {
            rmSync(stage, { recursive: true, force: true });
        }
    }
    return sdk;
}

const cross = process.argv[2] === '--cross';
if (process.argv.length !== (cross ? 3 : 2)) throw new Error('Usage: node build.mjs [--cross]');
if (cross) {
    // Apple's system linker cannot emit ELF. A local Rust installation can also supply ld.lld.
    if (process.platform === 'darwin') {
        const brew = process.arch === 'arm64' ? '/opt/homebrew' : '/usr/local';
        env.PATH = [join(brew, 'opt/llvm/bin'), join(brew, 'opt/lld/bin'), env.PATH].join(delimiter);
        if (spawnSync('ld.lld', ['--version'], { env }).error?.code === 'ENOENT') {
            const rust = execFileSync('rustc', ['--print', 'sysroot'], { encoding: 'utf8' }).trim();
            const host = process.arch === 'arm64' ? 'aarch64-apple-darwin' : 'x86_64-apple-darwin';
            env.PATH += delimiter + join(rust, 'lib/rustlib', host, 'bin/gcc-ld');
        }
    }
    env.CROSSBIND_FREEBSD_SYSROOT ||= await sysroot();
} else {
    if (process.platform !== 'freebsd' || process.arch !== 'x64') throw new Error('Use --cross outside FreeBSD x64.');
    delete env.CROSSBIND_FREEBSD_SYSROOT;
}

const manifest = new URL(import.meta.resolve('crossbind/package.json'));
const cli = fileURLToPath(new URL(JSON.parse(readFileSync(manifest, 'utf8')).bin.crossbind, manifest));
for (const output of ['executable', 'node-addon']) {
    execFileSync(process.execPath, [cli, 'build', '-p', cross ? 'freebsd' : 'host', '-o', output], { cwd, env, stdio: 'inherit' });
}
const binary = join(root, 'dist/probe.freebsd-x64');
const program = readFileSync(binary);
const addon = readFileSync(binary + '.node');
checkProgram(program, {
    target: 'FreeBSD amd64', machine: 62, abi: [9], loader: '/libexec/ld-elf.so.1',
    libraries: ['libc.so.7'],
});
checkElf(addon, [3]);
assert.ok(addon.includes('napi_register_module_v1\0'));
assert.ok(existsSync(join(root, 'dist/probe.native.cjs')));
if (!cross) await import('./verify.mjs');
else console.log('PASS FreeBSD x64 ELF executable and Node-API module');
