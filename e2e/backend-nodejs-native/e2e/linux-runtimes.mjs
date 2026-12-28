// Build the selected glibc addon (also linuxmusl for --alpine) and examples/backend-nodejs-wasm first.
// Pass --arch x64 or --arch arm64 to require only that architecture. Default to testing both.
import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';
import { parseArgs } from 'node:util';
import { name } from '../addon.mjs';
import { exercise } from './host-runtimes.mjs';
import { entries } from './entries.mjs';

const { values } = parseArgs({ options: {
    alpine: { type: 'boolean' }, entries: { type: 'boolean' }, arch: { type: 'string' },
} });
const { alpine } = values;
if (values.arch !== undefined && !['x64', 'arm64'].includes(values.arch)) throw new Error('Expected --arch x64 or --arch arm64.');
const images = alpine ? {
    arm64: {
        bun: 'oven/bun:1.4.5-alpine@sha256:f83eb0a4be45656a157f4f1927f2b3edb48fddd22cdc7321855ff74dfbef5d33',
        deno: 'denoland/deno:alpine-2.9.10@sha256:acfd7e5765f4cacd4bb29921dd703bee945ad1e96395da60e76899d76cad5dba',
    },
    x64: {
        bun: 'oven/bun:1.4.5-alpine@sha256:0a00c7befef11ec66adbc46655c64274108124546e32b5be8e571270d8c8ba31',
        deno: 'denoland/deno:alpine-2.9.10@sha256:f4e15908c9343f47a4c90462011736687e6991936c626716211d27cb2917434e',
    },
} : {
    arm64: {
        bun: 'oven/bun:1.4.5@sha256:ecd90f2f65896d7c48a5e4f6f78a48131c21f9679343961883177e0414ffbdf8',
        deno: 'denoland/deno:2.9.10@sha256:669b26ea6e28656e717a88165bf7748530b5d2011880fdc3c9b230e88c6518af',
    },
    x64: {
        bun: 'oven/bun:1.4.5@sha256:7c8e62d7fb0b0b5178cc4396ed24f026591ddbff6ce654ff1022acf195bb581b',
        deno: 'denoland/deno:2.9.10@sha256:77ba8203fb4765be5aa4711fc4280564f69fe1e0b09aa490a256ce01a082d5ff',
    },
};
const root = path.resolve(import.meta.dirname, '../../..');
const fixture = 'e2e/backend-nodejs-native';
const example = 'examples/backend-nodejs-wasm/dist';
const validation = path.join(root, '.chatgpt/validation/bun-deno');
fs.mkdirSync(validation, { recursive: true });
const stage = fs.mkdtempSync(path.join(validation, 'suite-'));

function input(relative) {
    const file = path.join(root, relative);
    if (!fs.lstatSync(file, { throwIfNoEntry: false })?.isFile()) throw new Error('Missing or unsafe ' + relative);
    return file;
}

function copy(relative) {
    const to = path.join(stage, relative);
    fs.mkdirSync(path.dirname(to), { recursive: true });
    fs.copyFileSync(input(relative), to);
    return to;
}

function suite(arch, runtime) {
    // The official Alpine Deno image runs its GNU binary with a private glibc.
    const platform = alpine && runtime === 'bun' ? 'linuxmusl' : 'linux';
    const docker = (source, mount, cwd = mount) => {
        // mkdtemp uses mode 0700. The Linux runner owning the bind mount may
        // have a different UID from the image user. Keep the container unprivileged.
        const uid = process.getuid?.();
        if (!uid) fs.chmodSync(source, 0o755);
        const user = uid ? uid + ':' + process.getgid() : '1000:1000';
        return [
            'docker', 'run', '--rm', '--platform', arch === 'x64' ? 'linux/amd64' : 'linux/arm64',
            '--read-only', '--network=none', '--cap-drop=ALL', '--security-opt=no-new-privileges',
            '--user', user, '--tmpfs', '/tmp', '-e', 'HOME=/tmp', '-e', 'DENO_DIR=/tmp/deno',
            '-e', 'DENO_NO_UPDATE_CHECK=1', '-e', 'NO_COLOR=1', '-w', cwd, '-v', source + ':' + mount + ':ro',
            '--entrypoint', runtime, images[arch][runtime],
        ];
    };
    if (values.entries) entries({ arch, runtime, platform, docker, stage });
    else exercise({ arch, runtime, platform, docker: docker(stage, '/suite', '/') });
}

try {
    // The installed-package test stages its own isolated consumer for each runtime.
    if (!values.entries) {
        for (const file of ['addon.mjs', 'e2e/direct.mjs', 'e2e/runtime-worker.mjs', `dist/${name}.native.cjs`]) copy(fixture + '/' + file);
        for (const suffix of ['js', 'wasm']) copy(`${example}/crossbind-example-backend-nodejs-wasm-wasm-wasm32-st-release.node.${suffix}`);
        copy(example + '/package.json');
    }
    for (const arch of values.arch ? [values.arch] : Object.keys(images)) {
        for (const target of alpine ? ['linuxmusl', 'linux'] : ['linux']) {
            const relative = `${fixture}/dist/${name}.${target}-${arch}.node`;
            const file = values.entries ? input(relative) : copy(relative);
            const elf = fs.readFileSync(file);
            assert.equal(elf.toString('latin1', 0, 6), '\x7fELF\x02\x01');
            assert.equal(elf.readUInt16LE(18), arch === 'arm64' ? 0xb7 : 0x3e);
            const cpu = arch === 'arm64' ? 'aarch64' : 'x86_64';
            assert.ok(elf.includes(target === 'linux' ? 'libc.so.6\0' : `libc.musl-${cpu}.so.1\0`));
        }
        for (const runtime of ['bun', 'deno']) suite(arch, runtime);
    }
} finally {
    fs.rmSync(stage, { recursive: true, force: true });
}
