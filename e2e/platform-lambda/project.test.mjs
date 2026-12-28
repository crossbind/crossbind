import assert from 'node:assert/strict';
import fs from 'node:fs';
import { join } from 'node:path';
import test from 'node:test';
import { pathToFileURL } from 'node:url';
import lambda from '@crossbind/extension-lambda';
import vercel from '@crossbind/extension-vercel';
import { stage } from '../../extensions/node-addon/functions/files.js';
import { handlerSource } from '../../extensions/node-addon/functions/handler.js';
import { elf, workspace } from './fixture.mjs';

const project = { name: 'sample', root: join(import.meta.dirname, 'project') };

test('Linux function outputs are opt-in and release only', () => {
    for (const factory of [lambda, vercel]) {
        const provider = factory();
        const output = provider.outputs[provider.name];
        assert.throws(() => output.product.facts({ project: { name: '../escape' } }), /project name/);
        const target = { platform: 'linux', arch: 'x64', machine: { variant: 'gnu' }, buildType: 'release' };
        assert.equal(output.runsOn(target), true);
        assert.equal(output.runsOn({ ...target, arch: 'arm64' }), true);
        for (const override of [{ arch: 'armv7' }, { machine: { variant: 'musl' } }, { buildType: 'debug' }, { platform: 'windows' }]) {
            assert.equal(output.runsOn({ ...target, ...override }), false);
        }
        assert.throws(() => provider.packager.make({ arch: '../x64' }), /x64 or arm64/);
    }
});

test('assembly keeps each machine’s addon, environment and data together', async t => {
    const outDir = workspace(t);
    const targets = ['arm64', 'x64'].map(arch => {
        const work = join(outDir, 'build-' + arch);
        const binary = 'sample.linux-' + arch + '.node';
        const data = join(work, 'message.txt');
        fs.mkdirSync(work);
        fs.writeFileSync(join(work, binary), elf(arch === 'arm64' ? 0xb7 : 0x3e));
        fs.writeFileSync(data, arch);
        return {
            arch, work, buildType: 'release', machine: { name: 'linux-' + arch }, files: { [binary]: {} },
            data: { [data]: 'prefix.txt' }, env: { MESSAGE: 'machine-' + arch },
        };
    });
    for (const provider of [lambda(), vercel()]) {
        const output = provider.outputs[provider.name];
        const made = await output.assemble({ project, targets, outDir });
        assert.equal(Object.keys(made).length, 2);
        for (const [folder, { arch, form }] of Object.entries(made)) {
            assert.equal(form, provider.name + '-function');
            assert.deepEqual(fs.readdirSync(folder).filter(file => file.endsWith('.node')), ['sample.linux-' + arch + '.node']);
            assert.equal(fs.readFileSync(join(folder, 'data/prefix.txt'), 'utf8'), arch);
            const source = fs.readFileSync(join(folder, 'sample.native.cjs'), 'utf8');
            assert.ok(source.includes('machine-' + arch));
            assert.ok(!source.includes('machine-' + (arch === 'arm64' ? 'x64' : 'arm64')));
        }
    }
});

test('a relocated handler initializes once and calls both languages through the selected project loader', async t => {
    const dir = workspace(t);
    const module = await handlerSource(project, 'index.mjs', 'handler');
    assert.doesNotMatch(module, /src\/native|file:\/\//);
    fs.mkdirSync(join(dir, 'data'));
    fs.writeFileSync(join(dir, 'data/prefix.txt'), 'test');
    fs.writeFileSync(join(dir, 'index.mjs'), module);
    fs.writeFileSync(join(dir, 'sample.native.cjs'), [
        'let count = 0;',
        'module.exports = async function() {',
        "    if (++count !== 1) throw new Error('second init');",
        '    return { cppEcho: text => text, rustDouble: n => n + n };',
        '};',
    ].join('\n'));
    const { handler } = await import(pathToFileURL(join(dir, 'index.mjs')));
    for (const value of [21, -3]) {
        assert.deepEqual(await handler({ message: '✓', value }), { echo: 'test✓', doubled: 2 * value });
    }
    await assert.rejects(handler({ message: '', value: 2 ** 30 }), /i32/);
    for (const minimumNode of ['invalid', '100.0.0']) {
        await assert.rejects(handler({ message: 'ok', value: 1, minimumNode }), /Unsupported Node/);
    }
    assert.equal((await handler({ message: 'ok', value: 1, minimumNode: '22.0.0' })).doubled, 2);
});

test('native imports share initNative and reject a missing named binding at module load', async t => {
    const root = workspace(t);
    fs.writeFileSync(join(root, 'api.h'), 'int doubled(int n);');
    fs.writeFileSync(join(root, 'api.rs'), 'pub fn doubled(n: i32) -> i32 { n + n }');
    for (const source of ['./api.h', './api.rs', 'crossbind/native']) {
        const compile = async name => {
            const dir = workspace(t);
            fs.writeFileSync(join(dir, 'sample.native.cjs'), `
                let calls = 0;
                module.exports = async () => {
                    if (++calls !== 1) throw new Error('second init');
                    return { doubled: n => n * 2 };
                };
            `);
            fs.writeFileSync(join(root, 'index.mjs'), `
                import { initNative, ${name} as fn } from '${source}';
                export async function handler(value) {
                    const [first, second] = await Promise.all([initNative(), initNative()]);
                    return [first === second, first.doubled === fn, fn(value)];
                }
                export default handler;
            `);
            const bundle = await handlerSource({ ...project, root }, 'index.mjs', 'handler', {}, ['x64'],
                source === 'crossbind/native' ? 'native' : undefined);
            const file = join(dir, name + '.mjs');
            fs.writeFileSync(file, bundle);
            return import(pathToFileURL(file));
        };
        const module = await compile('doubled');
        assert.deepEqual(await module.handler(21), [true, true, 42]);
        assert.deepEqual(await module.default(3), [true, true, 6]);
        await assert.rejects(compile('tpyo'), /missing.*tpyo/i);
    }
});

test('function staging rejects an output directory nested under its own data', t => {
    const root = workspace(t);
    const nested = join(root, 'app');
    fs.mkdirSync(nested);
    for (const parent of [root, nested]) {
        const output = join(parent, 'archive');
        assert.throws(() => stage(root, output, true), /outside the data directory/);
        assert.equal(fs.existsSync(output), false);
    }
});

test('handler bundling rejects unknown dependencies, missing exports and imports outside the project', async t => {
    const parent = workspace(t);
    const root = join(parent, 'app');
    fs.mkdirSync(root);
    fs.writeFileSync(join(parent, 'private.mjs'), 'export default 1;');
    fs.symlinkSync(join(parent, 'private.mjs'), join(root, 'link.mjs'));
    for (const [code, problem] of [
        ["import 'external-package';", /Unsupported handler import/],
        ["import './link.mjs';", /outside the project/],
        ["import '../private.mjs';", /outside the project/],
        ['export const handler = path => import(path);', /string literal/],
        ['export default () => 1;', /export handler/],
    ]) {
        fs.writeFileSync(join(root, 'index.mjs'), code);
        await assert.rejects(handlerSource({ ...project, root }, 'index.mjs', 'handler'), problem);
    }
    await assert.rejects(handlerSource(project, 'index.mjs', 'default'), /export default/);
    await assert.rejects(handlerSource(project, '/etc/passwd', 'handler'), /project-relative/);
});

test('declared npm packages use node exports and take their transitive imports with them', async t => {
    const root = workspace(t);
    const modules = join(root, 'node_modules');
    const lib = join(modules, '@app', 'numbers');
    const helpers = join(lib, 'node_modules', 'twice');
    fs.mkdirSync(helpers, { recursive: true });
    fs.writeFileSync(join(root, 'package.json'), JSON.stringify({ dependencies: { '@app/numbers': '1.0.0' } }));
    fs.writeFileSync(join(lib, 'package.json'), JSON.stringify({
        name: '@app/numbers', type: 'module', dependencies: { twice: '1.0.0' },
        exports: { './double': { node: './server.js', default: './browser.js' } },
    }));
    fs.writeFileSync(join(lib, 'server.js'), "import twice from 'twice'; export { twice };");
    fs.writeFileSync(join(helpers, 'package.json'), JSON.stringify({ name: 'twice', main: 'index.cjs' }));
    fs.writeFileSync(join(helpers, 'index.cjs'), 'module.exports = n => n * 2;');
    fs.writeFileSync(join(root, 'index.mjs'), "export async function handler(n) { return (await import('@app/numbers/double')).twice(n); }");
    const bundle = await handlerSource({ ...project, root }, 'index.mjs', 'handler');
    fs.renameSync(modules, join(root, 'unavailable'));
    fs.writeFileSync(join(root, 'deployed.mjs'), bundle);
    const { handler } = await import(pathToFileURL(join(root, 'deployed.mjs')));
    assert.equal(await handler(21), 42);
});

test('a relocated bundle keeps package imports, CommonJS JSON data and explicitly requested userland builtins', async t => {
    const root = workspace(t);
    const lib = join(root, 'node_modules', 'messages');
    const decoder = join(lib, 'node_modules', 'string_decoder');
    fs.mkdirSync(decoder, { recursive: true });
    fs.writeFileSync(join(root, 'package.json'), JSON.stringify({ dependencies: { messages: '1' } }));
    fs.writeFileSync(join(root, 'index.mjs'), "export { default, default as handler } from 'messages';");
    fs.writeFileSync(join(lib, 'package.json'), JSON.stringify({
        name: 'messages', type: 'module', main: 'index.js', dependencies: { string_decoder: '1' },
        imports: { '#style': { node: './style.cjs', default: './browser.js' }, '#data': './codes.json' },
    }));
    fs.writeFileSync(join(lib, 'index.js'), `
        import style from '#style';
        import data from '#data' with { type: 'json' };
        export default async () => {
            const { default: other } = await import('./codes.json', { with: { type: 'json' } });
            return other === data && style(data);
        };
    `);
    fs.writeFileSync(join(lib, 'style.cjs'), `
        const codes = require('./codes.json');
        const decoder = require('string_decoder/');
        module.exports = data => [
            data === codes && codes === require('./codes'), codes[42], Object.hasOwn(codes, '__proto__'),
            decoder, typeof require('string_decoder').StringDecoder,
        ];
    `);
    fs.writeFileSync(join(lib, 'codes.json'), '\uFEFF{"42":"answer","__proto__":{}}');
    fs.writeFileSync(join(decoder, 'package.json'), JSON.stringify({ name: 'string_decoder', main: 'index.js' }));
    fs.writeFileSync(join(decoder, 'index.js'), "module.exports = 'installed';");
    const deployed = join(workspace(t), 'output.mjs');
    fs.writeFileSync(deployed, await handlerSource({ ...project, root }, 'index.mjs', 'handler'));
    fs.renameSync(join(root, 'node_modules'), join(root, 'unavailable'));
    const module = await import(pathToFileURL(deployed));
    for (const entry of ['handler', 'default']) {
        assert.deepEqual(await module[entry](), [true, 'answer', true, 'installed', 'function']);
    }
});

test('only configured runtime packages can be loaded by a computed name in a relocated handler', async t => {
    const root = workspace(t);
    const lib = join(root, 'node_modules', '@app', 'dynamic');
    fs.mkdirSync(lib, { recursive: true });
    fs.writeFileSync(join(root, 'package.json'), JSON.stringify({ dependencies: { '@app/dynamic': '1.0.0' } }));
    fs.writeFileSync(join(lib, 'package.json'), JSON.stringify({ name: '@app/dynamic', main: 'index.cjs' }));
    fs.writeFileSync(join(lib, 'index.cjs'), "module.exports = key => require('./' + key + '.json').value;");
    fs.writeFileSync(join(lib, 'answer.json'), '{"value":42}');
    fs.writeFileSync(join(lib, 'private.json'), '{"value":0}');
    fs.writeFileSync(join(root, 'index.mjs'), [
        "import first from '@app/dynamic';",
        'export async function handler(name) {',
        '    const other = await import(name);',
        "    const { default: last } = await import('@app/dynamic');",
        "    return [first === last, last === other.default, other.default('answer')];",
        '}',
        'export default handler;',
    ].join('\n'));
    const runtimePackages = { '@app/dynamic': ['index.cjs', 'answer.json'] };
    for (const factory of [lambda, vercel]) {
        const provider = factory({ handler: 'index.mjs', runtimePackages });
        const work = workspace(t);
        const binary = 'sample.linux-x64.node';
        fs.writeFileSync(join(work, binary), elf(0x3e));
        const target = { arch: 'x64', work, buildType: 'release', machine: { name: 'linux-x64' }, files: { [binary]: {} }, data: {}, env: {} };
        const made = await provider.outputs[provider.name].assemble({ project: { ...project, root }, targets: [target], outDir: work });
        const [file] = Object.keys(made);
        assert.deepEqual(provider.packager.inputs({ file }), [join(file, 'node_modules')]);
        assert.equal(fs.existsSync(join(file, 'node_modules/@app/dynamic/private.json')), false);
        const aws = provider.name === 'lambda';
        const entry = await import(pathToFileURL(join(file, aws ? 'index.mjs' : 'serve.mjs')));
        const invoke = aws ? entry.handler : entry.default;
        assert.deepEqual(await invoke('@app/dynamic'), [true, true, 42]);
        for (const input of ['node:fs', 'fs', './index.mjs', '@app/dynamic/index.cjs', 'data:text/javascript,', { toString: () => '@app/dynamic' }]) {
            await assert.rejects(invoke(input), /Unknown function runtime package/);
        }
    }
});

test('CommonJS optional dependencies fall back only under a guarded require', async t => {
    const root = workspace(t);
    const pkg = join(root, 'node_modules', 'probe');
    fs.mkdirSync(pkg, { recursive: true });
    fs.writeFileSync(join(root, 'package.json'), JSON.stringify({ dependencies: { probe: '1' } }));
    fs.writeFileSync(join(root, 'index.mjs'), "export { default as handler } from 'probe';");
    const write = code => fs.writeFileSync(join(pkg, 'index.cjs'), code);
    const compile = () => handlerSource({ ...project, root }, 'index.mjs', 'handler');
    const metadata = {
        name: 'probe', main: 'index.cjs', optionalDependencies: { 'missing-addon': '1' },
        peerDependenciesMeta: { 'missing-peer': { optional: true } },
    };
    fs.writeFileSync(join(pkg, 'package.json'), JSON.stringify(metadata));
    write(`module.exports = () => {
        try { return require('missing-addon'); }
        catch (error) {
            try { return module.require(\`missing-peer/reader's guide.json\`); }
            catch (peer) { return [error.code, error.message, peer.code, peer.message]; }
        }
    };`);
    const file = join(workspace(t), 'entry.mjs');
    fs.writeFileSync(file, await compile());
    assert.deepEqual((await import(pathToFileURL(file))).handler(), [
        'MODULE_NOT_FOUND', 'Cannot find module missing-addon',
        'MODULE_NOT_FOUND', "Cannot find module missing-peer/reader's guide.json",
    ]);
    write("module.exports = require('missing-addon');");
    await assert.rejects(compile(), /Install the handler dependency/);
    write("try { module.exports = require('not-declared'); } catch { module.exports = 42; }");
    await assert.rejects(compile(), /Declare a runtime dependency/);
    const addon = join(pkg, 'node_modules', 'missing-addon');
    fs.mkdirSync(addon, { recursive: true });
    fs.writeFileSync(join(addon, 'package.json'), JSON.stringify({ name: 'missing-addon', main: 'index.cjs' }));
    fs.writeFileSync(join(addon, 'index.cjs'), 'module.exports = 42;');
    write("module.exports = () => { try { return require('missing-addon'); } catch { return -1; } };");
    const installed = join(workspace(t), 'installed.mjs');
    fs.writeFileSync(installed, await compile());
    fs.renameSync(addon, addon + '-unavailable');
    assert.equal((await import(pathToFileURL(installed))).handler(), 42);
});

test('a dependency using CommonJS file globals needs runtimePackages, but local names are safe', async t => {
    const root = workspace(t);
    const pkg = join(root, 'node_modules', 'probe');
    fs.mkdirSync(pkg, { recursive: true });
    fs.writeFileSync(join(root, 'package.json'), JSON.stringify({ dependencies: { probe: '1' } }));
    fs.writeFileSync(join(pkg, 'package.json'), JSON.stringify({ name: 'probe', main: 'index.cjs' }));
    fs.writeFileSync(join(root, 'index.mjs'), "export { default as handler } from 'probe';");
    const write = code => fs.writeFileSync(join(pkg, 'index.cjs'), code);
    const compile = runtime => handlerSource({ ...project, root }, 'index.mjs', 'handler', runtime);
    for (const name of ['__dirname', '__filename']) {
        write('module.exports = () => ' + name + ';');
        await assert.rejects(compile(), new RegExp('probe.*' + name + '.*runtimePackages'));
        assert.match(await compile({ probe: ['index.cjs'] }), /from ['"]probe['"]/);
    }
    write('module.exports = (__filename) => ({ __dirname: __filename }).__dirname;');
    await compile();
    write(`module.exports = () => {
        if (typeof __dirname === 'string') return __dirname;
        if ('undefined' !== typeof __filename && __filename.length) return 'unexpected';
        return typeof __filename !== 'undefined' ? __filename : 'fallback';
    };`);
    const file = join(workspace(t), 'guarded.mjs');
    fs.writeFileSync(file, await compile());
    assert.equal((await import(pathToFileURL(file))).handler(), 'fallback');
    for (const condition of ["typeof __filename === 'undefined'", "typeof __dirname !== 'undefined'"]) {
        write("module.exports = () => " + condition + " && __filename;");
        await assert.rejects(compile(), /probe.*__filename.*runtimePackages/);
    }
});

test('handler dependencies cannot import unrelated files or undeclared packages', async t => {
    const root = workspace(t);
    const lib = join(root, 'node_modules', 'checked');
    fs.mkdirSync(lib, { recursive: true });
    fs.writeFileSync(join(root, 'package.json'), JSON.stringify({
        dependencies: { checked: '1.0.0', absent: '1.0.0' }, devDependencies: { dev: '1.0.0' },
    }));
    fs.writeFileSync(join(lib, 'package.json'), JSON.stringify({
        name: 'checked', main: 'index.js', type: 'module', imports: { '#escape': './link.json' },
    }));
    fs.writeFileSync(join(root, 'private.js'), 'export default 42;');
    fs.symlinkSync(join(root, 'private.js'), join(lib, 'link.js'));
    fs.writeFileSync(join(root, 'private.json'), '42');
    fs.symlinkSync(join(root, 'private.json'), join(lib, 'link.json'));
    fs.writeFileSync(join(lib, 'invalid.json'), '{"value":}');
    const compile = () => handlerSource({ ...project, root }, 'index.mjs', 'handler');
    for (const [source, reason] of [
        ['dev', /Declare a runtime dependency/], ['absent', /Install the handler dependency/],
        ['checked/missing', /could not be resolved|could not resolve/i],
        ['checked/../../private.js', /Unsupported handler import/], ['./node_modules/checked/index.js', /Unsupported package import/],
    ]) {
        fs.writeFileSync(join(root, 'index.mjs'), "export { default as handler } from '" + source + "';");
        await assert.rejects(compile(), reason);
    }
    fs.writeFileSync(join(root, 'index.mjs'), "export { default as handler } from 'checked';");
    for (const [source, reason] of [
        ['../../private.js', /outside the project/], ['./link.js', /outside the project/],
        ['undeclared', /Declare a runtime dependency/], ['undeclared/', /Declare a runtime dependency/],
        ['undeclared//', /Unsupported handler import/], ['./invalid.json', /Invalid JSON.*invalid\.json/],
        ['./link.json', /outside the project/], ['#escape', /outside the project/],
    ]) {
        fs.writeFileSync(join(lib, 'index.js'), "export { default } from '" + source + "';");
        await assert.rejects(compile(), reason);
    }
    for (const [code, reason] of [
        ["import data from '#escape' with { type: 'json' }; export default data;", /outside the project/],
        ["export default () => import('./link.json', { with: { type: 'json' } });", /outside the project/],
        ["export { default } from './index.js' with { type: 'json' };", /Expected a JSON module/],
    ]) {
        fs.writeFileSync(join(lib, 'index.js'), code);
        await assert.rejects(compile(), reason);
    }
});
