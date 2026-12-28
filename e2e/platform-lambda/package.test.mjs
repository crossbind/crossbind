import assert from 'node:assert/strict';
import { execFileSync } from 'node:child_process';
import fs from 'node:fs';
import { join } from 'node:path';
import test from 'node:test';
import { pathToFileURL } from 'node:url';
import { addon, elf, fixture, loader, workspace } from './fixture.mjs';
import { packageLambda } from './package.mjs';

test('each ZIP works after relocation with only its own architecture, loader and data', async t => {
    const { root, source, out } = fixture(t);
    const arches = ['x64', 'arm64'];
    const files = arches.map(arch => packageLambda(arch, source, out));
    fs.renameSync(source, join(root, 'unavailable'));
    for (const [i, arch] of arches.entries()) {
        const location = join(root, arch);
        execFileSync('unzip', ['-q', files[i], '-d', location]);
        assert.deepEqual(fs.readdirSync(location).sort(), ['index.mjs', loader, addon(arch), 'data'].sort());
        const { handler } = await import(pathToFileURL(join(location, 'index.mjs')));
        assert.deepEqual(await handler({ message: 'İlk', value: 21 }), { echo: 'prefix:İlk', doubled: 42 });
        await assert.rejects(handler({ message: 'bad', value: 2 ** 30 }), /i32/);
        assert.deepEqual(await handler({ message: 'next', value: -1 }), { echo: 'prefix:next', doubled: -2 });
    }
});

test('the built Linux addon answers cold and warm calls from the extracted ZIP', async t => {
    if (process.platform !== 'linux' || !process.report.getReport().header.glibcVersionRuntime) {
        return t.skip('Requires a Linux glibc host.');
    }
    const source = join(import.meta.dirname, '../backend-nodejs-native/dist');
    if (!fs.existsSync(join(source, addon(process.arch)))) return t.skip('Build the Linux conformance addon for ' + process.arch);
    const root = workspace(t);
    const zip = packageLambda(process.arch, source, root);
    const location = join(root, 'function');
    execFileSync('unzip', ['-q', zip, '-d', location]);
    const { handler } = await import(pathToFileURL(join(location, 'index.mjs')));
    for (const message of ['ilk', 'ikinci']) {
        assert.deepEqual(await handler({ message, value: 21 }), { echo: message, doubled: 42 });
    }
});

test('a fresh ZIP drops removed data, a failed build preserves the previous ZIP', t => {
    const { source, out } = fixture(t);
    const build = () => packageLambda('arm64', source, out);
    const zip = build();
    fs.renameSync(join(source, 'data'), join(source, 'old-data'));
    assert.equal(build(), zip);
    assert.doesNotMatch(execFileSync('unzip', ['-Z1', zip], { encoding: 'utf8' }), /data/);
    const saved = fs.readFileSync(zip);
    fs.unlinkSync(join(source, loader));
    assert.throws(build, /native\.cjs/);
    assert.deepEqual(fs.readFileSync(zip), saved);
});

test('rejects unsupported machines, mismatched architecture, musl and corrupt files', t => {
    const { source, out } = fixture(t);
    assert.throws(() => packageLambda('../x64', source, out), /x64 or arm64/);
    for (const bad of [elf(0xb7), elf(0x3e, 'libc.musl-x86_64.so.1'), Buffer.alloc(64), Buffer.of(1)]) {
        fs.writeFileSync(join(source, addon('x64')), bad);
        assert.throws(() => packageLambda('x64', source, out), /glibc ELF64.*x64/);
    }
    assert.deepEqual(fs.readdirSync(out), []);
});

test('rejects links and ambiguous ZIP paths', t => {
    const { source, out } = fixture(t);
    const build = () => packageLambda('arm64', source, out);
    assert.throws(() => packageLambda('arm64', source, join(source, 'data', 'local')), /outside the data/);
    const file = join(source, 'data', '..\\escape');
    fs.writeFileSync(file, 'unsafe');
    assert.throws(build, /Unsafe ZIP entry/);
    fs.unlinkSync(file);
    fs.symlinkSync(join(source, '.env'), join(source, 'data', 'leak'));
    assert.throws(build, /Unexpected file type/);
    assert.deepEqual(fs.readdirSync(out), []);
});
