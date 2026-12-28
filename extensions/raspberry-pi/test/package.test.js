import assert from 'node:assert/strict';
import fs from 'node:fs';
import { join } from 'node:path';
import test from 'node:test';
import factory, { autostart, piDeb, piKiosk } from '@crossbind/extension-raspberry-pi';

test('the default export is a standalone Debian packager with optional labwc inputs', () => {
    assert.equal(factory, piDeb);
    const installer = factory();
    assert.equal(installer.contract, 13);
    assert.equal(installer.name, 'raspberry-pi');
    assert.equal(installer.packager.makes, 'deb');
    assert.deepEqual(installer.packager.from, { linux: 'app' });
    const basic = installer.packager.inputs();
    const launch = piDeb({ labwc: true }).packager.inputs();
    assert.deepEqual(launch, [...basic, join(installer.root, 'src/labwc.js')]);
    for (const file of launch) assert.ok(fs.statSync(file).isFile());
});

function project(t) {
    const root = fs.mkdtempSync(join(import.meta.dirname, 'kiosk-'));
    t.after(() => fs.rmSync(root, { recursive: true, force: true }));
    fs.mkdirSync(join(root, 'public/scripts'), { recursive: true });
    fs.writeFileSync(join(root, 'public/index.html'), '<script src="scripts/open.js"></script>');
    fs.writeFileSync(join(root, 'public/scripts/open.js'), 'document.title = "Before";');
    fs.writeFileSync(join(root, 'public/unlisted.txt'), 'private');
    return { root, source: 'public', files: ['index.html', 'scripts/open.js'] };
}

test('a kiosk uses the app host, stages only named files and prepares a copy', t => {
    const assets = project(t);
    const directory = join(assets.root, 'page');
    const config = piKiosk({
        ...assets, id: 'org.example.museum', name: 'Museum', labwc: true,
        prepare(folder) { fs.writeFileSync(join(folder, 'scripts/open.js'), 'document.title = "After";'); },
    });
    const [app, page, installer] = config.extensions;
    assert.equal(app.options.window.fullscreen, true);
    assert.equal(installer.options.labwc, true);
    assert.deepEqual(config.without, ['deb', 'tar-gz']);
    assert.equal(config.page, page.name);
    assert.equal(page.outputs, undefined);
    const [node, runner, tool] = page.integration.tool.build();
    assert.equal(node, process.execPath);
    assert.ok(fs.statSync(runner).isFile());
    assert.ok(page.integration.wraps({ localPage: tool }));
    let staged;
    assets.files.push('unlisted.txt');
    page.integration.wrap({ page: { into: () => directory, written: file => { staged = file; } } });
    assert.equal(staged, directory);
    assert.deepEqual(fs.readdirSync(staged).sort(), ['index.html', 'scripts']);
    assert.equal(fs.readFileSync(join(staged, 'scripts/open.js'), 'utf8'), 'document.title = "After";');
    assert.equal(fs.readFileSync(join(assets.root, 'public/scripts/open.js'), 'utf8'), 'document.title = "Before";');
});

test('an invalid or modified asset list cannot reach the app', t => {
    const assets = project(t);
    assert.throws(() => piKiosk({ ...assets, root: 'relative' }), /absolute/);
    assert.throws(() => piKiosk({ ...assets, source: '' }), /source/);
    assert.throws(() => piKiosk({ ...assets, prepare: true }), /callback/);
    function stage(prepare) {
        const { integration } = piKiosk({ ...assets, prepare }).extensions[1];
        integration.wrap({ page: {
            into: () => fs.mkdtempSync(join(assets.root, 'output-')),
            written: () => assert.fail('Invalid kiosk page accepted'),
        } });
    }
    assert.throws(() => stage(dir => fs.writeFileSync(join(dir, 'private.txt'), 'private')), /Unexpected kiosk file/);
    assert.throws(() => stage(dir => fs.unlinkSync(join(dir, 'index.html'))), /unsafe page file/);
    assert.throws(() => stage(async () => {}), /synchronously/);
});

test('each labwc block belongs to one Debian command and can be removed independently', () => {
    const base = '# local settings\n';
    const one = autostart(base, '--enable', 'museum-screen');
    const two = autostart(one, '--enable', 'info-board');
    assert.equal(autostart(two, '--enable', 'museum-screen'), two);
    assert.equal(autostart(two, '--disable', 'info-board'), one);
    assert.equal(autostart(one, '--disable', 'museum-screen'), base);
    for (const command of [undefined, '../museum', 'app\nquit', '$(run)', 'app &']) {
        assert.throws(() => autostart(base, '--enable', command), /Invalid Debian command/);
    }
});
