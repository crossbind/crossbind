import assert from 'node:assert/strict';
import { execFileSync } from 'node:child_process';
import fs from 'node:fs';
import { dirname, join } from 'node:path';
import test from 'node:test';
import { fileURLToPath, pathToFileURL } from 'node:url';
import lambda from '@crossbind/extension-lambda';
import { lambda as shared } from '@crossbind/extension-node-addon/functions';

test('the Lambda package owns its descriptor and keeps the Node addon function defaults', () => {
    const extension = lambda();
    assert.equal(extension.name, 'lambda');
    assert.equal(extension.contract, 13);
    assert.equal(extension.root, dirname(import.meta.dirname));
    assert.deepEqual(extension.options, shared().options);
    assert.equal(extension.options.handler, 'index.mjs');
    assert.equal(typeof extension.outputs.lambda.build, 'function');
    assert.equal(extension.packager.makes, 'lambda-zip');
    execFileSync(process.execPath, ['--no-addons', '--input-type=module', '-e',
        "import lambda from '@crossbind/extension-lambda'; lambda();"], { cwd: import.meta.dirname });
});

test('the CLI packages a custom handler as index.handler and refreshes a relocated Lambda ZIP', async t => {
    const root = fs.mkdtempSync(join(import.meta.dirname, '.test-'));
    t.after(() => fs.rmSync(root, { recursive: true, force: true }));
    const write = (file, contents) => fs.writeFileSync(join(root, file), contents);
    fs.mkdirSync(join(root, 'lib', 'x64', 'data'), { recursive: true });
    write('package.json', JSON.stringify({ name: 'math', version: '1.0.0', private: true }));
    write('crossbind.config.mjs', `import lambda from '@crossbind/extension-lambda';
        export default {
            platforms: ['linux'], arch: 'x64', output: 'lambda', outDir: 'out',
            extensions: [lambda({ handler: 'custom.mjs', prebuilt: 'lib/{arch}' })],
        };`);
    write('custom.mjs', "import { add } from 'crossbind/native'; export const handler = ({ value }) => add(value);");
    // Stand in for a foreign machine. Its ELF header is inspected and the test loader supplies the binding.
    const header = Buffer.alloc(64);
    header.write('\x7fELF\x02\x01\x01');
    header.writeUInt16LE(3, 16);
    header.writeUInt16LE(0x3e, 18);
    write('lib/x64/math.linux-x64.node', Buffer.concat([header, Buffer.from('libc.so.6\0napi_register_module_v1\0')]));
    write('lib/x64/math.native.cjs', `module.exports = async () => {
        const extra = Number(require('node:fs').readFileSync(__dirname + '/data/extra.txt', 'utf8'));
        return { add: value => value + extra };
    };`);
    write('lib/x64/private.txt', 'not selected');
    write('lib/x64/data/old.txt', 'to be removed');
    const pkg = new URL(import.meta.resolve('crossbind/package.json'));
    const cli = fileURLToPath(new URL(JSON.parse(fs.readFileSync(pkg, 'utf8')).bin.crossbind, pkg));
    const build = () => execFileSync(process.execPath, [cli, 'build'], {
        cwd: root, timeout: 30000, stdio: 'pipe', env: { ...process.env, CROSSBIND_RUNNER: 'local', ZIPOPT: '-x *.node' },
    });
    const archive = join(root, 'out/lambda-linux-x64.zip');
    for (const extra of [2, 5]) {
        write('lib/x64/data/extra.txt', String(extra));
        build();
        assert.deepEqual(fs.readdirSync(join(root, 'out')), ['lambda-linux-x64.zip']);
        const dir = join(root, 'unpacked-' + extra);
        execFileSync('unzip', ['-q', archive, '-d', dir], { env: { PATH: process.env.PATH } });
        assert.deepEqual(fs.readdirSync(dir).sort(), ['data', 'index.mjs', 'math.linux-x64.node', 'math.native.cjs']);
        assert.deepEqual(fs.readdirSync(join(dir, 'data')).sort(), extra === 2 ? ['extra.txt', 'old.txt'] : ['extra.txt']);
        const { handler } = await import(pathToFileURL(join(dir, 'index.mjs')));
        assert.equal(await handler({ value: 40 }), 40 + extra);
        if (extra === 2) fs.unlinkSync(join(root, 'lib/x64/data/old.txt'));
    }
    const previous = fs.readFileSync(archive);
    write('lib/x64/math.linux-x64.node', 'broken');
    assert.throws(build, /ELF64.*x64/);
    assert.deepEqual(fs.readFileSync(archive), previous);
});
