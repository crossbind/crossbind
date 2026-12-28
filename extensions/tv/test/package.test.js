import assert from 'node:assert/strict';
import { execFileSync } from 'node:child_process';
import fs from 'node:fs';
import { join } from 'node:path';
import test from 'node:test';
import { fileURLToPath } from 'node:url';
import tv, { tizen, webos } from '@crossbind/extension-tv';

const widget = '<widget xmlns="http://www.w3.org/ns/widgets" xmlns:tv="http://tizen.org/ns/widgets" id="https://example.org/clock" version="1.2.3">' +
    '<tv:profile name="tv-samsung"/><tv:application package="ClockTV123" id="ClockTV123.Clock" required_version="2.3"/>' +
    '<name>Clock</name><content src="ui/clock.html"/><icon src="ui/clock.png"/></widget>';
const app = {
    id: 'org.example.clock', type: 'web', title: 'Clock', vendor: 'Example', version: '1.2.3',
    main: 'ui/clock.html', icon: 'ui/clock.png',
};
const files = [app.main, app.icon, 'time.wasm'];
const wasm = Buffer.from('0061736d01000000', 'hex');

function fixture(t) {
    const root = fs.mkdtempSync(join(import.meta.dirname, 'project-'));
    t.after(() => fs.rmSync(root, { recursive: true, force: true }));
    const page = join(root, 'static');
    const work = join(root, 'work');
    fs.mkdirSync(join(page, 'ui'), { recursive: true });
    fs.mkdirSync(work);
    fs.writeFileSync(join(page, app.main), '<title>Clock</title>');
    fs.writeFileSync(join(page, app.icon), Buffer.from(
        'iVBORw0KGgoAAAANSUhEUgAAAAEAAAABCAQAAAC1HAwCAAAAC0lEQVR42mNk+A8AAQUBAScY42YAAAAASUVORK5CYII=', 'base64'));
    fs.writeFileSync(join(page, 'time.wasm'), wasm);
    fs.writeFileSync(join(page, 'private.txt'), 'unlisted');
    fs.writeFileSync(join(root, 'samsung.xml'), widget);
    fs.writeFileSync(join(root, 'lg.json'), JSON.stringify(app));
    return { root, page, work, options: { root, source: 'static', files } };
}

test('one static project can package nested assets without using the example or a compiler', t => {
    const { root } = fixture(t);
    assert.equal(tv, tizen);
    assert.equal(tv().name, 'tizen');
    assert.equal(webos().name, 'webos');
    assert.equal(webos({ source: null }).integration, undefined);
    fs.writeFileSync(join(root, 'package.json'), '{"name":"clock","private":true,"version":"1.2.3"}');
    fs.writeFileSync(join(root, 'crossbind.config.mjs'), [
        "import { tizen } from '@crossbind/extension-tv';",
        "export default { platforms: ['wasm'], output: 'tizen', extensions: [tizen({",
        "root: import.meta.dirname, source: 'static', manifest: 'samsung.xml', files: " + JSON.stringify(files),
        '})] };',
    ].join('\n'));
    const pkg = new URL(import.meta.resolve('crossbind/package.json'));
    const cli = fileURLToPath(new URL(JSON.parse(fs.readFileSync(pkg)).bin.crossbind, pkg));
    const build = () => execFileSync(process.execPath, [cli, 'build'], {
        cwd: root, stdio: 'pipe', timeout: 30000, env: { ...process.env, ZIPOPT: '-x time.wasm' },
    });
    build();
    const out = join(root, 'dist/tv-unsigned.wgt');
    const read = (...args) => execFileSync('unzip', args, { env: { PATH: process.env.PATH } });
    assert.deepEqual(read('-Z1', out).toString().trim().split(/\r?\n/).sort(), [...files, 'config.xml'].sort());
    assert.deepEqual(read('-p', out, 'time.wasm'), wasm);
    assert.equal(read('-p', out, 'config.xml').toString(), widget);
    const previous = fs.readFileSync(out);
    fs.writeFileSync(join(root, 'static/time.wasm'), 'broken');
    assert.throws(build, /Invalid TV Wasm/);
    assert.deepEqual(fs.readFileSync(out), previous);
});

test('webOS uses the selected entry and verifies the package the CLI actually produced', async t => {
    const { options, work, page } = fixture(t);
    const extension = webos({ ...options, manifest: 'lg.json', async prepare(directory) {
        fs.writeFileSync(join(directory, 'ui/locale.js'), 'export default "en"');
        return { files: ['ui/locale.js'] };
    } });
    const archive = app.id + '_' + app.version + '_all.ipk';
    const assemble = main => extension.outputs.webos.assemble({
        page, work,
        run([tool, flag, , out, directory]) {
            if (tool === 'ares-config') return 'Current profile set to tv';
            assert.equal(tool, 'ares-package');
            if (flag === '--info') return [
                'Package: ' + app.id, 'Version: ' + app.version, 'Architecture: all',
                'id: ' + app.id, 'version: ' + app.version, 'type: web', 'main: ' + main,
            ].join('\n');
            assert.deepEqual(fs.readdirSync(directory).sort(), ['appinfo.json', 'time.wasm', 'ui']);
            assert.deepEqual(fs.readdirSync(join(directory, 'ui')).sort(), ['clock.html', 'clock.png', 'locale.js']);
            fs.writeFileSync(join(out, archive), main);
        },
    });
    assert.equal((await assemble(app.main))[archive], archive);
    await assert.rejects(assemble('index.html'), /Unexpected webOS TV archive/);
    assert.equal(fs.readFileSync(join(work, archive), 'utf8'), app.main);
});

test('invalid TV identities and references are rejected before running the packager', async t => {
    const { root, options, work, page } = fixture(t);
    for (const [from, to] of [
        ['tv-samsung', 'mobile'], ['ClockTV123.Clock', 'OtherTV123.Clock'], ['ClockTV123.Clock', 'ClockTV123.'],
        [app.main, 'private.txt'], [app.icon, '../logo.png'], ['</widget>', ''],
    ]) {
        fs.writeFileSync(join(root, 'config.xml'), widget.replace(from, to));
        await assert.rejects(tizen(options).outputs.tizen.assemble({ work, page }), /Tizen|TV asset/);
    }
    for (const change of [{ id: '../escape' }, { version: '1' }, { type: 'native' }, { main: 'private.txt' },
        { icon: '../logo.png' }, { bgImage: 'private.txt' }]) {
        fs.writeFileSync(join(root, 'appinfo.json'), JSON.stringify({ ...app, ...change }));
        await assert.rejects(webos(options).outputs.webos.assemble({ work, page }), /webOS TV|TV asset/);
    }
    for (const archive of ['../out.wgt', '-x.wgt', 'NUL.wgt', 'bad.zip']) assert.throws(() => tizen({ archive }), /filename/);
});

test('webOS cannot drop selected assets through app exclusions or reserved filenames', async t => {
    const { root, options, work, page } = fixture(t);
    fs.writeFileSync(join(root, 'appinfo.json'), JSON.stringify({ ...app, exclude: ['*.wasm'] }));
    await assert.rejects(webos(options).outputs.webos.assemble({ work, page }), /Remove exclude/);
    fs.mkdirSync(join(page, 'package-properties'));
    for (const file of ['ui/test.ipk', 'package.properties', 'package-properties/app.js', 'ui/package_properties']) {
        fs.writeFileSync(join(page, file), '');
        const extension = webos({ ...options, manifest: 'lg.json', files: [...files, file] });
        await assert.rejects(extension.outputs.webos.assemble({ work, page }), /ares-package excludes/);
    }
});

test('hooks cannot silently add files, links, or invalid Wasm to either package', async t => {
    const { options, work, page } = fixture(t);
    for (const [create, manifest] of [[tizen, 'samsung.xml'], [webos, 'lg.json']]) {
        const assemble = prepare => {
            const { outputs, name } = create({ ...options, manifest, prepare });
            return outputs[name].assemble({ work, page });
        };
        await assert.rejects(assemble(dir => fs.writeFileSync(join(dir, 'secret'), 'key')), /Unexpected TV page file/);
        await assert.rejects(assemble(dir => fs.writeFileSync(join(dir, 'time.wasm'), 'invalid')), /Invalid TV Wasm/);
        if (process.platform !== 'win32') {
            await assert.rejects(assemble(dir => {
                fs.symlinkSync(join(page, 'private.txt'), join(dir, 'alias'));
                return { files: ['alias'] };
            }), /unsafe page file/);
        }
    }
});
