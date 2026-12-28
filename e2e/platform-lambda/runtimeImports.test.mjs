import assert from 'node:assert/strict';
import { execFileSync } from 'node:child_process';
import fs from 'node:fs';
import { join } from 'node:path';
import test from 'node:test';
import { pathToFileURL } from 'node:url';
import lambda from '@crossbind/extension-lambda';
import vercel from '@crossbind/extension-vercel';
import { handlerSource } from '../../extensions/node-addon/functions/handler.js';
import { elf, workspace } from './fixture.mjs';

const name = '@app/message';
const runtimePackages = { [name]: ['plugins/basic.cjs', 'data/info.json'], semver: ['internal/identifiers.js'] };

function fixture(t) {
    const root = workspace(t);
    const pkg = join(root, 'node_modules', name);
    fs.mkdirSync(join(pkg, 'plugins'), { recursive: true });
    fs.mkdirSync(join(pkg, 'data'));
    fs.writeFileSync(join(root, 'package.json'), JSON.stringify({ dependencies: { [name]: '1', semver: '7' } }));
    fs.writeFileSync(join(pkg, 'package.json'), JSON.stringify({
        name,
        exports: {
            '.': './index.cjs',
            './display/*': { import: './plugins/*.cjs', default: './unused.cjs' },
            './info': './data/info.json',
            './escape': '../outside.js',
        },
    }));
    fs.writeFileSync(join(pkg, 'index.cjs'), "module.exports = require('./plugins/basic.cjs');");
    fs.writeFileSync(join(pkg, 'plugins/basic.cjs'), "module.exports = key => require('../data/' + key + '.json').value;");
    fs.writeFileSync(join(pkg, 'data/info.json'), '{"value":42}');
    return { name: 'sample', root };
}

for (const factory of [lambda, vercel]) {
    test(factory.name + ' keeps selected package subpaths external in the relocated artifact', async t => {
        const project = fixture(t);
        fs.writeFileSync(join(project.root, 'index.mjs'), [
            "import first from '@app/message/display/basic';",
            "import ids from 'semver/internal/identifiers.js';",
            "import manifest from 'semver/package.json' with { type: 'json' };",
            'export async function handler() {',
            "    const { default: other } = await import('@app/message/display/basic');",
            "    const { default: info } = await import('@app/message/info', { with: { type: 'json' } });",
            "    return [first === other, other('info'), ids.compareIdentifiers('9', '10'), manifest.name, info.value];",
            '}',
            'export default handler;',
        ].join('\n'));
        const provider = factory({ handler: 'index.mjs', runtimePackages });
        const work = workspace(t);
        const binary = 'sample.linux-x64.node';
        fs.writeFileSync(join(work, binary), elf(0x3e));
        const target = { arch: 'x64', work, buildType: 'release', machine: { name: 'linux-x64' }, files: { [binary]: {} }, data: {}, env: {} };
        const made = await provider.outputs[provider.name].assemble({ project, targets: [target], outDir: work });
        const [file] = Object.keys(made);
        const [artifact] = provider.packager.make({ file, work: workspace(t), arch: 'x64' });
        fs.renameSync(join(project.root, 'node_modules'), join(project.root, 'unavailable'));
        const dest = join(workspace(t), 'deployed');
        const aws = provider.name === 'lambda';
        if (aws) execFileSync('unzip', ['-q', artifact, '-d', dest]);
        else fs.renameSync(join(artifact, '.vercel/output/functions/api/native.func'), dest);
        const script = join(dest, aws ? 'index.mjs' : 'serve.mjs');
        const entry = await import(pathToFileURL(script));
        assert.deepEqual(await (aws ? entry.handler : entry.default)(), [true, 42, -1, 'semver', 42]);
        assert.match(fs.readFileSync(script, 'utf8'), /from ['"]semver\/internal\/identifiers\.js['"]/);
    });
}

test('reject unsupported runtime module types and incorrect or indeterminate import attributes', async t => {
    const project = fixture(t);
    const selected = { ...runtimePackages, semver: ['README.md', 'internal/identifiers.js'] };
    for (const [script, reason] of [
        ["export { default as handler } from 'semver/README.md';", /Unsupported runtime module.*README\.md/],
        ["export const handler = () => import('semver/package.json');", /semver\/package\.json.*type.*json/],
        ["export { default as handler } from '@app/message/info';", /@app\/message\/info.*type.*json/],
        ["export const handler = () => import('semver/internal/identifiers.js', { with: { type: 'json' } });", /JSON.*identifiers\.js/],
        ["export { default as handler } from 'semver/package.json' with { type: 'text' };", /Unsupported import attributes/],
        ["export { name as handler } from 'semver/package.json' with { type: 'json' };", /only a default export/],
        ["export const handler = options => import('semver/package.json', options);", /import attribute/],
        ["import a from '@app/message/info' with { type: 'json' }; export const handler = () => a || import('@app/message/info');", /Inconsistent import attributes/],
    ]) {
        fs.writeFileSync(join(project.root, 'index.mjs'), script);
        await assert.rejects(handlerSource(project, 'index.mjs', 'handler', selected), reason);
    }
});

test('JSON module data must parse without executing the handler', async t => {
    const project = fixture(t);
    const file = join(project.root, 'node_modules', name, 'data/info.json');
    fs.writeFileSync(join(project.root, 'index.mjs'), [
        "import * as info from '@app/message/info' with { type: 'json' };",
        "throw new Error('never run on the build host');",
        'export const handler = () => info.default.value;',
    ].join('\n'));
    const compile = () => handlerSource(project, 'index.mjs', 'handler', runtimePackages);
    fs.writeFileSync(file, '{"value":}');
    await assert.rejects(compile(), /Invalid JSON.*@app\/message\/info/);
    fs.writeFileSync(file, '\uFEFF{"value":42}');
    await compile();
});

test('computed names preserve JSON import attributes and still enforce the package allowlist', async t => {
    const project = fixture(t);
    const pkg = join(project.root, 'node_modules', name);
    fs.writeFileSync(join(pkg, 'package.json'), JSON.stringify({ name, exports: './data/info.json' }));
    fs.writeFileSync(join(project.root, 'index.mjs'), "export const handler = id => import(id, { with: { type: 'json' } });");
    const script = join(project.root, 'bundle.mjs');
    const selected = { [name]: ['data/info.json'] };
    fs.writeFileSync(script, await handlerSource(project, 'index.mjs', 'handler', selected));
    const { handler } = await import(pathToFileURL(script));
    assert.equal((await handler(name)).default.value, 42);
    await assert.rejects(handler('semver/package.json'), /Unknown function runtime package/);
});

test('reject missing, private, escaping or unselected package entries before deploying', async t => {
    const project = fixture(t);
    for (const [source, reason] of [
        ['@app/message', /index\.cjs.*runtimePackages/],
        ['@app/message/plugins/basic.cjs', /ERR_PACKAGE_PATH_NOT_EXPORTED/],
        ['@app/message/display/absent', /absent\.cjs/],
        ['@app/message/escape', /ERR_INVALID_PACKAGE_TARGET/],
        ['@app/message/../outside', /Unsupported handler import/],
    ]) {
        fs.writeFileSync(join(project.root, 'index.mjs'), "export const handler = () => import('" + source + "');");
        await assert.rejects(handlerSource(project, 'index.mjs', 'handler', runtimePackages), reason);
    }
    fs.writeFileSync(join(project.root, 'index.mjs'), 'export const handler = name => import(name);');
    await assert.rejects(handlerSource(project, 'index.mjs', 'handler', { [name]: ['data/info.json'] }), /index\.cjs.*runtimePackages/);
});

test('check the entry against each target architecture while leaving computed names restricted to package roots', async t => {
    const project = fixture(t);
    const selected = { [name]: ['index.cjs', 'plugins/{arch}.cjs'] };
    const mod = join(project.root, 'node_modules', name, 'plugins', 'x64.cjs');
    fs.writeFileSync(mod, 'module.exports = 42;');
    fs.writeFileSync(join(project.root, 'index.mjs'), [
        "import answer from '@app/message/display/x64';",
        'export const handler = name => name ? import(name) : answer;',
    ].join('\n'));
    const compile = arches => handlerSource(project, 'index.mjs', 'handler', selected, arches);
    await assert.rejects(compile(['x64', 'arm64']), /plugins\/x64\.cjs.*runtimePackages.*arm64/);
    const script = join(project.root, 'bundle.mjs');
    fs.writeFileSync(script, await compile(['x64']));
    const { handler } = await import(pathToFileURL(script));
    assert.equal(handler(), 42);
    await assert.rejects(handler('@app/message/display/x64'), /Unknown function runtime package/);
});

test('a dependency importing a selected subpath must resolve the same installed package', async t => {
    const project = fixture(t);
    const consumer = join(project.root, 'node_modules', 'consumer');
    const nested = join(consumer, 'node_modules', name);
    fs.mkdirSync(nested, { recursive: true });
    fs.writeFileSync(join(project.root, 'package.json'), JSON.stringify({ dependencies: { consumer: '1', [name]: '1' } }));
    fs.writeFileSync(join(consumer, 'package.json'), JSON.stringify({
        name: 'consumer', type: 'module', main: 'index.js', dependencies: { [name]: '2' },
    }));
    fs.writeFileSync(join(nested, 'package.json'), JSON.stringify({ name, version: '2.0.0' }));
    fs.writeFileSync(join(project.root, 'index.mjs'), "export { default as handler } from 'consumer';");
    for (const code of [
        "export { default } from '@app/message/display/basic';",
        "export default () => import('@app/message/display/basic');",
    ]) {
        fs.writeFileSync(join(consumer, 'index.js'), code);
        await assert.rejects(handlerSource(project, 'index.mjs', 'handler', runtimePackages), /Conflicting runtime package versions/);
    }
});
