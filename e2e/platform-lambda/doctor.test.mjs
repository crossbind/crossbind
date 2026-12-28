import assert from 'node:assert/strict';
import fs from 'node:fs';
import { join } from 'node:path';
import test from 'node:test';
import lambda from '@crossbind/extension-lambda';
import vercel from '@crossbind/extension-vercel';
import { elf, workspace } from './fixture.mjs';

const project = { name: 'function-probe', root: join(import.meta.dirname, 'project') };

test('doctor resolves native imports and both handler exports without running the handlers', async () => {
    const config = { output: ['lambda', 'vercel'] };
    for (const provider of [lambda(), vercel()]) {
        const lines = await provider.doctor({ project, config });
        const entry = provider.name === 'lambda' ? 'index.mjs' : 'serve.mjs';
        assert.ok(lines.some(line => line.ok?.includes(entry)), JSON.stringify(lines));
    }
});

test('doctor skips unrelated outputs and explains the required export of a custom handler', async t => {
    const root = workspace(t);
    const file = join(root, 'custom.mjs');
    fs.writeFileSync(file, 'throw new Error("must never run"); export function handler() {}');
    const api = { project: { ...project, root }, config: { output: 'vercel' } };
    assert.deepEqual(await lambda().doctor(api), []);
    const check = () => vercel({ handler: 'custom.mjs' }).doctor(api);
    assert.match((await check())[0].fail, /custom\.mjs.*export default/);
    fs.writeFileSync(file, 'throw new Error("must never run"); export default function serve() {}');
    assert.match((await check())[0].ok, /custom\.mjs/);
    assert.deepEqual(fs.readdirSync(root), ['custom.mjs']);
});

test('doctor reports missing imports before a native build', async t => {
    const root = workspace(t);
    fs.writeFileSync(join(root, 'serve.mjs'), 'export { default } from "undeclared-lib";');
    const lines = await vercel().doctor({ project: { ...project, root }, config: {} });
    assert.match(lines[0].fail, /serve\.mjs.*undeclared-lib/);
});

test('doctor checks even unimported runtime files for each selected architecture without staging them', async t => {
    const root = workspace(t);
    const folder = join(root, 'node_modules', 'probe');
    fs.mkdirSync(folder, { recursive: true });
    fs.writeFileSync(join(root, 'package.json'), JSON.stringify({ dependencies: { probe: '1' } }));
    fs.writeFileSync(join(root, 'serve.mjs'), 'export default function serve() {}');
    fs.writeFileSync(join(folder, 'package.json'), JSON.stringify({ name: 'probe' }));
    fs.writeFileSync(join(folder, 'x64.node'), elf(0x3e));
    const check = async (runtimePackages, arch) => {
        const lines = await vercel({ runtimePackages }).doctor({ project: { ...project, root }, config: { arch } });
        return lines[0];
    };
    const files = { probe: ['{arch}.node'] };
    assert.ok((await check(files, 'x64')).ok);
    assert.ok((await check(files, ['wasm32', 'x64'])).ok);
    assert.ok((await check(files, job => {
        assert.deepEqual(job, { platform: 'linux', output: 'vercel', threading: 'mt', buildType: 'release' });
        return 'x64';
    })).ok);
    assert.match((await check(files, 'wasm32')).fail, /Select x64 or arm64/);
    assert.match((await check(files)).fail, /arm64\.node/);
    assert.match((await check({ probe: ['x64.node'] }, ['x64', 'arm64'])).fail, /addon for arm64/);
    assert.match((await check({ probe: ['../outside'] })).fail, /Unsafe runtime package file/);
    assert.match((await check({ probe: ['x64.node', 'x64.node'] })).fail, /Duplicate runtime package file/);
    assert.match((await check({ undeclared: ['index.js'] })).fail, /Declare a runtime dependency/);
    assert.deepEqual(fs.readdirSync(root).sort(), ['node_modules', 'package.json', 'serve.mjs']);
});

test('only Lambda needs an installed zip command', async t => {
    const previous = process.env.PATH;
    t.after(() => { process.env.PATH = previous; });
    process.env.PATH = workspace(t);
    const api = { project, config: { output: ['lambda', 'vercel'] } };
    const lambdaLines = await lambda().doctor(api);
    assert.ok(lambdaLines.some(line => line.fail?.includes('zip')), JSON.stringify(lambdaLines));
    assert.ok((await vercel().doctor(api)).every(line => line.ok));
});
