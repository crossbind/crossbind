import assert from 'node:assert/strict';
import { execFileSync, spawnSync } from 'node:child_process';
import fs from 'node:fs';
import { join } from 'node:path';
import test from 'node:test';
import { fileURLToPath, pathToFileURL } from 'node:url';
import vercel from '@crossbind/extension-vercel';

test('Vercel discovery uses its own package and needs no compiler or native addon', () => {
    const extension = vercel();
    assert.equal(extension.name, 'vercel');
    assert.equal(extension.contract, 13);
    assert.equal(extension.root, join(import.meta.dirname, '..'));
    assert.equal(extension.options.handler, 'serve.mjs');
    assert.equal(typeof extension.outputs.vercel.build, 'function');
    assert.equal(extension.packager.makes, 'vercel-build-output');
    execFileSync(process.execPath, ['--no-addons', '--input-type=module', '-e',
        "import vercel from '@crossbind/extension-vercel'; vercel();"], { cwd: import.meta.dirname });
});

function project(t) {
    const root = fs.mkdtempSync(join(import.meta.dirname, '.test-'));
    t.after(() => fs.rmSync(root, { recursive: true, force: true }));
    const write = (file, content) => fs.writeFileSync(join(root, file), content);
    write('package.json', JSON.stringify({ name: 'answer', version: '1.0.0', private: true }));
    write('crossbind.config.mjs', `import vercel from '@crossbind/extension-vercel';
        export default {
            name: 'answer', platforms: ['linux'], arch: ['arm64', 'x64'], output: 'vercel',
            extensions: [vercel({ prebuilt: 'native/{arch}' })],
        };`);
    write('serve.mjs', `import { read } from './read.h';
        export default function serve(request, response) { response.end(read()); }`);
    write('read.h', 'const char *read();');
    for (const arch of ['arm64', 'x64']) {
        const dir = join('native', arch);
        fs.mkdirSync(join(root, dir, 'data'), { recursive: true });
        write(join(dir, 'data/value.txt'), arch);
        write(join(dir, '.env'), 'unselected');
        // Read the staged data through a stand-in loader without loading foreign ELF bytes.
        const header = Buffer.alloc(64);
        header.write('\x7fELF\x02\x01\x01');
        header.writeUInt16LE(3, 16);
        header.writeUInt16LE(arch === 'arm64' ? 0xb7 : 0x3e, 18);
        write(join(dir, 'answer.linux-' + arch + '.node'), Buffer.concat([header, Buffer.from('libc.so.6\0napi_register_module_v1\0')]));
        write(join(dir, 'answer.native.cjs'), `module.exports = async () => ({
            read: () => require('node:fs').readFileSync(__dirname + '/data/value.txt', 'utf8')
        });`);
    }
    const pkg = new URL(import.meta.resolve('crossbind/package.json'));
    const cli = fileURLToPath(new URL(JSON.parse(fs.readFileSync(pkg, 'utf8')).bin.crossbind, pkg));
    const build = (args = [], failure) => {
        const result = spawnSync(process.execPath, [cli, 'build', ...args], {
            cwd: root, encoding: 'utf8', timeout: 30000, env: { ...process.env, CROSSBIND_RUNNER: 'local' },
        });
        const log = result.stdout + result.stderr;
        assert.equal(result.status, failure ? 1 : 0, result.error?.message ?? log);
        if (failure) assert.match(log, failure);
    };
    const output = arch => join(root, 'dist', arch, '.vercel/output');
    return { root, build, output };
}

test('a CLI build isolates each Vercel function and runs from the relocated v3 output', async t => {
    const { root, build, output } = project(t);
    build();
    fs.renameSync(join(root, 'native'), join(root, 'unavailable'));
    for (const arch of ['arm64', 'x64']) {
        const relocated = join(root, 'relocated-' + arch);
        fs.renameSync(output(arch), relocated);
        const dir = join(relocated, 'functions/api/native.func');
        assert.deepEqual(JSON.parse(fs.readFileSync(join(relocated, 'config.json'))), { version: 3 });
        assert.deepEqual(JSON.parse(fs.readFileSync(join(dir, '.vc-config.json'))), {
            runtime: 'nodejs24.x', architecture: arch === 'x64' ? 'x86_64' : arch,
            handler: 'serve.mjs', launcherType: 'Nodejs',
        });
        assert.deepEqual(fs.readdirSync(dir).sort(), [
            '.vc-config.json', 'answer.linux-' + arch + '.node', 'answer.native.cjs', 'data', 'serve.mjs',
        ]);
        const { default: serve } = await import(pathToFileURL(join(dir, 'serve.mjs')));
        let reply;
        await serve({}, { end(value) { reply = value; } });
        assert.equal(reply, arch);
    }
});

test('a cached rebuild refuses to overwrite an existing Edge function', t => {
    const { build, output } = project(t);
    const args = ['-a', 'x64'];
    build(args);
    const config = join(output('x64'), 'functions/api/native.func/.vc-config.json');
    const original = '{"runtime":"edge","entrypoint":"edge.js"}';
    fs.writeFileSync(config, original);
    build(args, /Refusing to merge/);
    assert.equal(fs.readFileSync(config, 'utf8'), original);
});

test('Vercel preserves project routes on first packaging and on a cached rebuild', t => {
    const { build, output } = project(t);
    const args = ['-a', 'x64'];
    const dir = output('x64');
    const config = join(dir, 'config.json');
    const routes = JSON.stringify({ version: 3, routes: [{ src: '/api/(.*)', dest: '/api/native' }] });
    fs.mkdirSync(dir, { recursive: true });
    for (const cached of [false, true]) {
        fs.writeFileSync(config, routes);
        build(args, /Refusing to merge.*config\.json/);
        assert.equal(fs.readFileSync(config, 'utf8'), routes);
        assert.equal(fs.existsSync(join(dir, 'functions/api/native.func/serve.mjs')), cached);
        fs.unlinkSync(config);
        build(args);
        assert.deepEqual(JSON.parse(fs.readFileSync(config, 'utf8')), { version: 3 });
        build(args);
    }
});
