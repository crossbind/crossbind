import assert from 'node:assert/strict';
import fs from 'node:fs';
import { join } from 'node:path';
import { test } from 'node:test';
import linux from '../../extensions/linux/index.js';
import config from './kiosk/crossbind.config.mjs';
import { autostart } from './labwc.mjs';
import piKiosk, { checkHost, piDeb } from './pi.mjs';
import { checkStartup } from './wayland.mjs';

test('the fullscreen app selects only the arm64 GNU Linux host and Debian installer', () => {
    const { output, platforms, arch } = config;
    const host = linux();
    assert.deepEqual([output, platforms, arch], ['app', [host.name], 'arm64']);
    const machine = host.platform.machines[arch];
    assert.deepEqual([machine.cpu, machine.variant], ['aarch64', 'gnu']);
    const app = config.extensions.find(extension => extension.name === 'app');
    assert.equal(app.outputs[output].runsOn({ machine, arch }), true);
    assert.equal(app.options.window.fullscreen, true);
    const packages = [...app.extensions, ...config.extensions].filter(item => item.packager?.from.linux && !config.without.includes(item.name));
    assert.equal(packages[0].name, 'pi-deb');
    assert.equal(packages[0].options.labwc, false);
    assert.deepEqual(packages.map(item => item.packager.makes), ['deb']);
});

test('Pi projects must explicitly supply a page and only use GNU Linux ARM64 packages', () => {
    const root = import.meta.dirname;
    assert.throws(() => piKiosk({ root, files: ['game.js'] }), /index.html/);
    assert.throws(() => piDeb({ root, labwc: 'yes' }), /true or false/);
    const { packager } = piDeb({ root });
    for (const [platform, arch] of [['linuxmusl', 'arm64'], ['linux', 'x64'], ['linux', ['arm64', 'x64']]]) {
        assert.throws(() => packager.make({ platform, arch }), /Linux arm64/);
    }
    assert.throws(() => packager.make({
        platform: 'linux', arch: 'arm64', product: { executable: '../game' }, project: { name: 'game' },
    }), /executable/);
});

test('a custom kiosk page stages only named files and refuses missing or escaped assets', t => {
    const root = fs.mkdtempSync(join(import.meta.dirname, 'page-'));
    t.after(() => fs.rmSync(root, { recursive: true, force: true }));
    fs.mkdirSync(join(root, 'public/js'), { recursive: true });
    fs.writeFileSync(join(root, 'public/index.html'), '<script src="./js/start.js"></script>');
    fs.writeFileSync(join(root, 'public/js/start.js'), 'document.title = "Museum";');
    fs.writeFileSync(join(root, 'public/unrelated.txt'), 'leave out');
    const directory = join(root, 'staged');
    let written = null;
    const stage = asset => {
        const { extensions } = piKiosk({ root, source: 'public', files: ['index.html', asset] });
        const page = { into: () => directory, written: output => { written = output; } };
        extensions.find(item => item.name === 'pi-page').integration.wrap({ page });
    };
    assert.throws(() => stage('../secret.txt'), /Invalid page path/);
    assert.throws(() => stage('missing.txt'), /Missing or unsafe page file/);
    assert.equal(written, null);
    stage('js/start.js');
    assert.equal(written, directory);
    assert.deepEqual(fs.readdirSync(directory).sort(), ['index.html', 'js']);
    assert.equal(fs.readFileSync(join(directory, 'js/start.js'), 'utf8'), 'document.title = "Museum";');
});

test('a renamed x64 binary, truncated header or musl loader cannot pass for a Pi host', () => {
    const elf = Buffer.alloc(64);
    elf.write('\x7fELF\x02\x01\x01');
    elf.writeUInt16LE(3, 16);
    elf.writeUInt16LE(0x3e, 18);
    assert.throws(() => checkHost(elf), /AArch64/);
    assert.throws(() => checkHost(elf.subarray(0, 7)), /AArch64/);
    elf.writeUInt16LE(0xb7, 18);
    assert.throws(() => checkHost(Buffer.concat([elf, Buffer.from('/lib/ld-musl-aarch64.so.1\0')])), /ld-linux/);
});

test('labwc only gains one guarded Wayland command on request and preserves unrelated edits', () => {
    const original = '# café\nmy-panel &';
    assert.throws(() => autostart(original), /--enable/);
    assert.equal(autostart(original, '--disable'), original);
    const enabled = autostart(original, '--enable');
    assert.match(enabled, /WAYLAND_DISPLAY.*-x \/usr\/bin\/crossbind-pi-kiosk/);
    assert.match(enabled, /GDK_BACKEND=wayland \/usr\/bin\/crossbind-pi-kiosk &/);
    assert.equal(autostart(enabled, '--enable'), enabled);
    assert.equal(autostart(enabled + '\n# user', '--disable'), original + '\n# user');
    assert.throws(() => autostart(enabled.replace('wayland', 'x11'), '--disable'), /Edited/);
    assert.throws(() => autostart(enabled + enabled, '--enable'), /duplicate/);
    assert.throws(() => autostart('', '--enable', 'game;ls'), /Invalid Debian command/);
    const custom = autostart(enabled, '--enable', 'museum');
    assert.match(custom, /GDK_BACKEND=wayland \/usr\/bin\/museum &/);
    assert.equal(autostart(custom, '--disable', 'museum'), enabled);
});

test('the installed kiosk must report a complete local page, its rendered content and removal', () => {
    const page = {
        platform: 'linux', arch: 'arm64', ready: 'complete', url: 'crossbind://app/',
        viewport: [1280, 720], films: ['Last Ferry', 'The Kiln', 'Night Shift', 'First Light'],
        features: 'WebAssembly SIMD available · Exceptions available',
    };
    const report = changes => 'KIOSK_READY ' + JSON.stringify({ ...page, ...changes }) + '\n';
    const removed = 'KIOSK_REMOVED profile preserved\n';
    checkStartup(report({}) + removed);
    for (const changes of [
        { platform: 'macos' }, { arch: 'x64' }, { ready: 'loading' }, { url: 'https://localhost/' },
        { viewport: [800, 600] }, { films: [] }, { features: 'Checking WebAssembly support…' },
    ]) assert.throws(() => checkStartup(report(changes) + removed));
    assert.throws(() => checkStartup(report({})));
    assert.throws(() => checkStartup(removed));
    assert.throws(() => checkStartup(report({}) + report({}) + removed));
    const before = report({ title: 'Before' });
    const after = report({ title: 'After' });
    checkStartup(before + after + removed, ['Before', 'After']);
    assert.throws(() => checkStartup(before + before + removed, ['Before', 'After']));

    const labwc = title => 'KIOSK_SEAT headless\n' + report({ title }) +
        'KIOSK_SEAT x11 pointer keyboard touch\n' + report({ title, viewport: [1024, 768] });
    const both = labwc('Before') + labwc('After') + removed;
    const check = log => checkStartup(log, ['Before', 'After'], true);
    check(both);
    assert.throws(() => check(both.replace('KIOSK_SEAT headless', 'KIOSK_SEAT headless pointer')));
    assert.throws(() => check(both.replace('pointer keyboard touch', 'pointer')));
    assert.throws(() => check(both.replace('KIOSK_SEAT x11', 'KIOSK_SEAT headless')));
    assert.throws(() => check(both.replace('KIOSK_SEAT headless', '')));
});
