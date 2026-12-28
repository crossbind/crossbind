import assert from 'node:assert/strict';
import { execFileSync, spawnSync } from 'node:child_process';
import fs from 'node:fs';
import { join } from 'node:path';
import test from 'node:test';
import { cli } from './build.mjs';
import { addon, elf, fixture } from './fixture.mjs';
import lambdaProvider from './provider/index.mjs';
import vercelProvider from '../platform-vercel/provider.mjs';

function project(t) {
    const { root, source, out } = fixture(t);
    const url = path => JSON.stringify(new URL(path, import.meta.url).href);
    fs.writeFileSync(join(root, 'crossbind.config.mjs'), [
        'import lambda from ' + url('./provider/index.mjs'),
        'import vercel from ' + url('../platform-vercel/provider.mjs'),
        'const source = ' + JSON.stringify(source),
        "export default { name: 'probe', platforms: ['linux'], arch: ['x64', 'arm64'], outDir: 'out',",
        "    output: ['lambda', 'vercel'], extensions: [lambda(source), vercel(source)] }",
    ].join('\n'));
    function run(args = [], failure) {
        const result = spawnSync(process.execPath, [cli, 'build', ...args], { cwd: root, encoding: 'utf8', timeout: 30000 });
        assert.equal(result.status, failure ? 1 : 0, result.error?.message ?? result.stderr + result.stdout);
        if (failure) assert.match(result.stderr, failure);
    }
    return {
        run, source, out,
        lambda: arch => join(out, 'lambda-linux-' + arch + '.zip'),
        vercel: arch => join(out, arch, '.vercel', 'output', 'functions', 'api', 'native.func'),
    };
}

test('crossbind packs both private functions for each machine and refreshes changed data', t => {
    const { run, source, out, lambda, vercel } = project(t);
    fs.writeFileSync(join(source, 'unrelated.linuxmusl-x64.node'), 'unrelated');
    run();
    assert.deepEqual(fs.readdirSync(out).sort(), ['arm64', 'lambda-linux-arm64.zip', 'lambda-linux-x64.zip', 'x64']);
    for (const arch of ['x64', 'arm64']) {
        const entries = execFileSync('unzip', ['-Z1', lambda(arch)], { encoding: 'utf8' }).trim().split('\n');
        assert.deepEqual(entries.filter(name => name.endsWith('.node')), [addon(arch)]);
        assert.deepEqual(fs.readdirSync(vercel(arch)).filter(name => name.endsWith('.node')), [addon(arch)]);
    }
    fs.writeFileSync(join(source, 'data', 'local', 'prefix'), 'new');
    run(['-a', 'arm64']);
    for (const [arch, value] of [['x64', 'prefix:'], ['arm64', 'new']]) {
        assert.equal(execFileSync('unzip', ['-p', lambda(arch), 'data/local/prefix'], { encoding: 'utf8' }), value);
        assert.equal(fs.readFileSync(join(vercel(arch), 'data', 'local', 'prefix'), 'utf8'), value);
    }
});

test('crossbind rejects musl, invalid prebuilt addons, data links and existing Edge functions', t => {
    for (const provider of [lambdaProvider(), vercelProvider()]) {
        assert.throws(() => provider.packager.make({ arch: '../arm64' }), /x64 or arm64/);
    }
    const { run, source, vercel, lambda } = project(t);
    run(['-p', 'linuxmusl', '-o', 'lambda'], /lambda.*nothing to do/);
    run(['-a', 'arm64', '-o', 'vercel']);
    assert.equal(fs.existsSync(lambda('arm64')), false);
    const file = join(vercel('arm64'), '.vc-config.json');
    const original = '{"runtime":"edge"}';
    fs.writeFileSync(file, original);
    run(['-a', 'arm64', '-o', 'vercel'], /Refusing to merge/);
    assert.equal(fs.readFileSync(file, 'utf8'), original);
    fs.writeFileSync(join(source, addon('x64')), elf(0xb7));
    run(['-a', 'x64', '-o', 'lambda'], /ELF64.*x64/);
    fs.symlinkSync(join(source, '.env'), join(source, 'data', 'link'));
    run(['-a', 'arm64', '-o', 'lambda'], /Unexpected file type/);
    assert.equal(fs.existsSync(lambda('arm64')), false);
    assert.equal(fs.existsSync(lambda('x64')), false);
});
