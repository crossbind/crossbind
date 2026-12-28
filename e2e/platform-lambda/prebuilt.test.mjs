import assert from 'node:assert/strict';
import { execFileSync } from 'node:child_process';
import fs from 'node:fs';
import { join } from 'node:path';
import test from 'node:test';
import { pathToFileURL } from 'node:url';
import { lambda, vercel } from '../../extensions/node-addon/functions/index.js';
import { elf, workspace } from './fixture.mjs';

const prebuilt = 'binaries/{arch}';
const machines = { arm64: 0xb7, x64: 0x3e };

function app(t) {
    const root = workspace(t);
    for (const [arch, machine] of Object.entries(machines)) {
        const dir = join(root, 'binaries', arch);
        fs.mkdirSync(join(dir, 'data'), { recursive: true });
        fs.writeFileSync(join(dir, 'data/target.txt'), arch);
        fs.writeFileSync(join(dir, 'math.linux-' + arch + '.node'), elf(machine));
        fs.writeFileSync(join(dir, 'math.native.cjs'), [
            'let calls = 0;',
            'module.exports = async () => {',
            "    if (++calls !== 1) throw new Error('initialized twice');",
            "    const target = require('node:fs').readFileSync(__dirname + '/data/target.txt', 'utf8');",
            '    return { twice: n => 2 * n, target };',
            '};',
        ].join('\n'));
        fs.writeFileSync(join(dir, '.env'), 'unused');
    }
    fs.writeFileSync(join(root, 'index.mjs'), [
        "import { twice, target } from 'crossbind/native';",
        'export const handler = value => [target, twice(value)];',
    ].join('\n'));
    fs.writeFileSync(join(root, 'serve.mjs'), "export { handler as default } from './index.mjs';");
    return { root, name: 'math' };
}

test('the shared functions entry can discover both modes before loading any host addons', () => {
    const probe = `import { lambda, vercel } from '@crossbind/extension-node-addon/functions';
        for (const create of [lambda, vercel]) {
            const { name, outputs } = create();
            if (!outputs[name].build || create({ prebuilt: 'bin' }).outputs[name].build) process.exit(1);
        }`;
    execFileSync(process.execPath, ['--no-addons', '--input-type=module', '-e', probe], {
        cwd: join(import.meta.dirname, '../../extensions/node-addon'),
    });
});

test('prebuilt functions stage one loader, addon and data tree per CPU without a native build', async t => {
    const project = app(t);
    for (const provider of [lambda({ prebuilt }), vercel({ prebuilt })]) {
        const { name, outputs } = provider;
        const outDir = workspace(t);
        const targets = Object.keys(machines).map(arch => ({ arch, work: join(outDir, arch + '-work') }));
        assert.equal(outputs[name].binding, undefined);
        assert.equal(outputs[name].build, undefined);
        assert.ok((await provider.doctor({ project, config: {} })).every(line => line.ok));
        assert.deepEqual(fs.readdirSync(outDir), []);
        const staged = await outputs[name].assemble({ project, targets, outDir });
        assert.equal(Object.keys(staged).length, 2);
        for (const [folder, { arch }] of Object.entries(staged)) {
            const entry = name === 'lambda' ? 'index.mjs' : 'serve.mjs';
            assert.deepEqual(fs.readdirSync(folder).sort(), ['data', entry, 'math.native.cjs', 'math.linux-' + arch + '.node'].sort());
            const module = await import(pathToFileURL(join(folder, entry)));
            const invoke = name === 'lambda' ? module.handler : module.default;
            assert.deepEqual(invoke(21), [arch, 42]);
            assert.deepEqual(invoke(-4), [arch, -8]);
        }
    }
});

test('doctor and assembly reject unsafe paths, wrong-machine files and links in selected data', async t => {
    const project = app(t);
    const outDir = workspace(t);
    const targets = [{ arch: 'x64', work: join(outDir, 'work') }];
    const check = async (pattern, message) => {
        const provider = vercel({ prebuilt: pattern });
        const lines = await provider.doctor({ project, config: { arch: 'x64' } });
        assert.match(lines[0].fail, message);
        await assert.rejects(provider.outputs.vercel.assemble({ project, targets, outDir }), message);
    };
    for (const invalid of ['', '../binaries', 'binaries/{cpu}', '/binaries', 'C:/files', 'a\\b', false, null]) {
        await check(invalid, /project-relative prebuilt directory/);
    }
    const dir = join(project.root, 'binaries/x64');
    fs.symlinkSync('binaries', join(project.root, 'link'));
    await check('link/{arch}', /unsafe prebuilt directory/);
    fs.symlinkSync('../math.native.cjs', join(dir, 'data/link'));
    await check(prebuilt, /Unsafe prebuilt data/);
    fs.unlinkSync(join(dir, 'data/link'));
    fs.mkdirSync(join(dir, 'data/node_modules'));
    await check(prebuilt, /Unsafe prebuilt data/);
    fs.renameSync(join(dir, 'data'), join(dir, 'elsewhere'));
    assert.ok((await vercel({ prebuilt }).doctor({ project, config: { arch: 'x64' } }))[0].ok);
    fs.symlinkSync('elsewhere', join(dir, 'data'));
    await check(prebuilt, /prebuilt data directory/);
    fs.unlinkSync(join(dir, 'data'));
    fs.writeFileSync(join(dir, 'math.linux-x64.node'), elf(machines.arm64));
    await check(prebuilt, /addon for x64/);
    fs.unlinkSync(join(dir, 'math.native.cjs'));
    await check(prebuilt, /math\.native\.cjs/);
    fs.symlinkSync('../arm64/math.native.cjs', join(dir, 'math.native.cjs'));
    await check(prebuilt, /unsafe prebuilt file.*math\.native\.cjs/);
    assert.ok((await vercel({ prebuilt }).doctor({ project, config: { arch: 'arm64' } }))[0].ok);
});

test('the prebuilt import belongs to the application, never a dependency or source build', async t => {
    const project = app(t);
    const check = async provider => (await provider.doctor({ project, config: { arch: 'x64' } }))[0];
    assert.match((await check(vercel())).fail, /Use crossbind\/native only/);
    const lib = join(project.root, 'node_modules/math-lib');
    fs.mkdirSync(lib, { recursive: true });
    fs.writeFileSync(join(project.root, 'package.json'), JSON.stringify({ dependencies: { 'math-lib': '1.0.0' } }));
    fs.writeFileSync(join(project.root, 'serve.mjs'), "export { default } from 'math-lib';");
    fs.writeFileSync(join(lib, 'package.json'), JSON.stringify({ name: 'math-lib', type: 'module', main: 'index.js' }));
    fs.writeFileSync(join(lib, 'index.js'), "export { twice as default } from 'crossbind/native';");
    assert.match((await check(vercel({ prebuilt }))).fail, /Use crossbind\/native only/);
});
