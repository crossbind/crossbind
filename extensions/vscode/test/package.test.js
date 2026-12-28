import assert from 'node:assert/strict';
import { execFileSync } from 'node:child_process';
import fs from 'node:fs';
import { join } from 'node:path';
import test from 'node:test';
import vscode from '@crossbind/extension-vscode';

const host = process.platform + '-' + process.arch;
const addon = `assets/answer.${host}.node`;
const wasm = 'assets/answer.wasm';
const options = { root: 'source files', manifest: 'plugin.json', files: ['LICENSE'], host: [addon], web: [wasm] };

function project(t) {
    const root = fs.mkdtempSync(join(import.meta.dirname, 'project-'));
    t.after(() => fs.rmSync(root, { recursive: true, force: true }));
    const source = join(root, options.root);
    const work = join(root, 'work');
    fs.mkdirSync(work);
    fs.mkdirSync(join(source, 'assets'), { recursive: true });
    const manifest = {
        name: 'answer', publisher: 'example', version: '1.2.3', engines: { vscode: '^1.85.0' },
        repository: 'https://github.com/crossbind/crossbind.git',
        main: './assets/main.js', browser: 'assets/web.js',
        contributes: { commands: [{ command: 'answer.run', title: 'Answer' }] },
        scripts: { 'vscode:prepublish': 'exit 1' }, vsce: { signTool: 'should-never-run' }, files: ['private.txt'],
    };
    const write = (file, data) => fs.writeFileSync(join(source, file), data);
    write(options.manifest, JSON.stringify(manifest));
    write('assets/main.js', 'exports.activate = () => 42;');
    write('assets/web.js', 'exports.activate = () => 21 * 2;');
    write('LICENSE', 'MIT');
    write('private.txt', 'unselected');
    write(addon, 'prebuilt asset');
    write(wasm, Buffer.from('0061736d01000000', 'hex'));
    const context = { work, project: { root }, platform: 'wasm' };
    return { context, manifest, source, write };
}

test('discovery is independent of a project or VSIX tools', () => {
    const extension = vscode();
    assert.equal(extension.contract, 13);
    assert.equal(extension.name, 'vscode');
    assert.throws(() => vscode({ web: 'module.wasm' }), /arrays/);
});

test('vsce stages only the declared assets and the selected entry without running manifest hooks', t => {
    const { context, source, manifest } = project(t);
    const output = vscode(options).outputs.vscode;
    for (const target of [host, 'web']) {
        const web = target === 'web';
        const script = web ? 'assets/web.js' : 'assets/main.js';
        const asset = web ? wasm : addon;
        const request = { ...context, platform: web ? 'wasm' : 'host' };
        const inputs = output.inputs(request);
        assert.deepEqual(inputs.filter(file => file.startsWith(source + '/')),
            [options.manifest, script, 'LICENSE', asset].map(file => join(source, file)));
        const name = 'answer-' + target + '.vsix';
        const build = () => output.build({ ...request, inputs });
        assert.deepEqual(build(), [name]);
        const file = join(context.work, name);
        const unzip = (...args) => execFileSync('unzip', args, { env: { PATH: process.env.PATH } });
        const read = path => unzip('-p', file, 'extension/' + path);
        assert.deepEqual(unzip('-Z1', file).toString().trim().split(/\r?\n/).sort(),
            ['[Content_Types].xml', 'extension.vsixmanifest', 'extension/package.json', 'extension/LICENSE.txt',
                'extension/' + asset, 'extension/' + script].sort());
        const shipped = JSON.parse(read('package.json'));
        for (const key of ['scripts', 'vsce', web ? 'main' : 'browser']) assert.ok(!Object.hasOwn(shipped, key));
        assert.equal(shipped.name, 'answer');
        assert.deepEqual(read(asset), fs.readFileSync(join(source, asset)));
        assert.deepEqual(read(script), fs.readFileSync(join(source, script)));
        if (web) {
            const before = fs.readFileSync(file);
            fs.utimesSync(join(source, script), 1000000000, 1000000000);
            build();
            assert.deepEqual(fs.readFileSync(file), before);
        }
    }
    assert.deepEqual(JSON.parse(fs.readFileSync(join(source, options.manifest))), manifest);
});

test('an invalid identity, undeclared path, symlink or misplaced native addon fails before packaging', t => {
    const { context, manifest, source, write } = project(t);
    const inputs = (override = {}, request = context) => vscode({ ...options, ...override }).outputs.vscode.inputs(request);
    assert.throws(() => inputs({ manifest: '../plugin.json' }), /Invalid page path/);
    assert.throws(() => inputs({ web: [addon] }), /Unexpected native/);
    write('wrong.linux-other.node', 'wrong architecture');
    assert.throws(() => inputs({ host: ['wrong.linux-other.node'] }, { ...context, platform: 'host' }), /Unexpected native/);
    write('package.json', '{}');
    assert.throws(() => inputs({ files: ['package.json'] }), /generates package.json/);
    assert.throws(() => inputs({ files: ['ASSETS/WEB.js'] }), /Duplicate/);
    fs.symlinkSync('assets', join(source, 'linked'));
    assert.throws(() => inputs({ files: ['linked/main.js'] }), /unsafe/);
    write(options.manifest, JSON.stringify({ ...manifest, name: '../escape' }));
    assert.throws(() => inputs(), /extension name/);
    write(options.manifest, JSON.stringify({ ...manifest, browser: '../escape.js' }));
    assert.throws(() => inputs(), /Invalid page path/);
    write(options.manifest, JSON.stringify({ ...manifest, browser: undefined }));
    assert.throws(() => inputs(), /script in browser/);
});

test('the optional debug suffix on a crossbind addon preserves its host restriction', t => {
    const { context, write } = project(t);
    const local = `assets/answer.${host}.debug.node`;
    const foreign = `assets/answer.${host === 'linux-x64' ? 'darwin-arm64' : 'linux-x64'}.debug.node`;
    const inputs = file => vscode({ ...options, host: [file] }).outputs.vscode.inputs({ ...context, platform: 'host' });
    for (const file of [local, foreign]) write(file, 'prebuilt asset');
    assert.doesNotThrow(() => inputs(local));
    assert.throws(() => inputs(foreign), /Unexpected native/);
});

test('a broken WebAssembly rebuild leaves the previous VSIX intact', t => {
    const { context, write } = project(t);
    const file = join(context.work, 'answer-web.vsix');
    fs.writeFileSync(file, 'previous');
    const output = vscode(options).outputs.vscode;
    const inputs = output.inputs(context);
    write(wasm, 'incomplete');
    assert.throws(() => output.build({ ...context, inputs }), /Invalid VSIX Wasm/);
    assert.deepEqual(fs.readdirSync(context.work), ['answer-web.vsix']);
    assert.equal(fs.readFileSync(file, 'utf8'), 'previous');
});
