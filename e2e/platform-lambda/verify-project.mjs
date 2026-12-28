// The handlers use this project's C++ and Rust sources. No prebuilt addon is required.
import assert from 'node:assert/strict';
import { execFileSync } from 'node:child_process';
import { createHash } from 'node:crypto';
import fs from 'node:fs';
import { join } from 'node:path';
import { build } from './build.mjs';
import { verifyLambda } from './verify.mjs';
import { verifyVercel } from '../platform-vercel/verify.mjs';

const project = join(import.meta.dirname, 'project');
const dist = join(project, 'dist');
function snapshot() {
    const entries = fs.readdirSync(dist, { recursive: true, withFileTypes: true });
    return entries.filter(e => e.isFile()).map(e => {
        const file = join(e.parentPath, e.name);
        return [file, createHash('sha256').update(fs.readFileSync(file)).digest('hex')];
    }).sort();
}

build(project);
for (const arch of ['arm64', 'x64']) {
    const binary = 'function-probe.linux-' + arch + '.node';
    const files = ['function-probe.native.cjs', binary, 'data/prefix.txt'];
    const archive = join(dist, 'lambda-linux-' + arch + '.zip');
    const zip = execFileSync('unzip', ['-Z1', archive], { encoding: 'utf8' }).trim().split('\n');
    assert.deepEqual(zip.sort(), [...files, 'index.mjs', 'data/'].sort());
    const dir = join(dist, arch, '.vercel/output/functions/api/native.func');
    assert.deepEqual(fs.readdirSync(dir, { recursive: true }).sort(), [...files, 'data', '.vc-config.json', 'serve.mjs'].sort());
}

const first = snapshot();
build(project);
assert.deepEqual(snapshot(), first);
console.log('PASS repeated build and package contents for both architectures');
verifyLambda(dist, '✓');
verifyVercel(dist, '✓');
