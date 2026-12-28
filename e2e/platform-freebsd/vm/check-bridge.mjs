// Exercise the pinned fallback offline. Pass a local npm archive or use the VM's cached copy.
import assert from 'node:assert/strict';
import { execFileSync } from 'node:child_process';
import { createHash } from 'node:crypto';
import { copyFileSync, existsSync, mkdirSync, mkdtempSync, readFileSync, rmSync } from 'node:fs';
import { basename, join, resolve } from 'node:path';
import { stageBridge } from './host.mjs';

const work = resolve(import.meta.dirname, '../../../.chatgpt/validation/freebsd-vm');
mkdirSync(work, { recursive: true });
const root = mkdtempSync(join(work, 'bridge-check-'));
const cached = (url, sha256) => {
    const name = basename(new URL(url).pathname);
    const file = process.argv[2] || join(work, 'inputs', name);
    if (!existsSync(file)) throw new Error('Pass the local ' + name + ' archive to check-bridge.mjs.');
    assert.equal(createHash('sha256').update(readFileSync(file)).digest('hex'), sha256, 'Invalid bridge-tools SHA-256');
    return file;
};

try {
    const modules = join(root, 'node_modules');
    const dir = join(modules, '@crossbind/bridge-tools');
    const project = join(root, 'project/src/native');
    mkdirSync(project, { recursive: true });
    copyFileSync(resolve(import.meta.dirname, '../project/src/native/probe.h'), join(project, 'probe.h'));
    for (const file of ['swig.mjs', 'probe.i']) copyFileSync(join(import.meta.dirname, file), join(root, file));
    await stageBridge({ bridge: join(root, 'unbuilt'), modules, run: execFileSync, fetchFile: cached });
    // A complete local package is preferred automatically. Pinned mode must still verify its archive.
    await stageBridge({ bridge: dir, modules: join(root, 'local'), fetchFile: () => assert.fail('unexpected download') });
    const rejected = join(root, 'rejected');
    await assert.rejects(stageBridge({
        bridge: dir, modules: rejected, pinned: true, run: execFileSync,
        fetchFile: url => cached(url, '0'.repeat(64)),
    }), /Invalid bridge-tools SHA-256/);
    assert.equal(existsSync(rejected), false);
    const { swig } = JSON.parse(readFileSync(join(dir, 'dist/manifest.json')));
    const { components } = JSON.parse(readFileSync(join(dir, 'sbom.cdx.json')));
    assert.equal(components.find(item => item.name === 'swig').version, swig.rev);
    assert.ok(existsSync(join(dir, 'dist/licenses/swig-LICENSE-GPL')));
    execFileSync(process.execPath, [join(root, 'swig.mjs')], { stdio: 'inherit' });
    assert.match(readFileSync(join(root, 'probe.i.cpp'), 'utf8'), /"twice", &twice/);
} finally {
    rmSync(root, { recursive: true, force: true });
}
