import assert from 'node:assert/strict';
import fs from 'node:fs';
import { join } from 'node:path';
import { test } from 'node:test';
import linux from '../../extensions/linux/index.js';
import config from './kiosk/crossbind.config.mjs';
import { autostart } from './labwc.mjs';
import { checkHost, piDeb, piKiosk } from '@crossbind/extension-raspberry-pi';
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
    assert.equal(packages[0].name, 'raspberry-pi');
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

// A minimal ELF64 layout with a non-zero load address and no section headers.
function host(loader = '/lib/ld-linux-aarch64.so.1') {
    const elf = Buffer.alloc(512);
    elf.write('\x7fELF\x02\x01\x01');
    elf.writeUInt16LE(3, 16);
    elf.writeUInt16LE(183, 18);
    elf.writeUInt32LE(1, 20);
    elf.writeBigUInt64LE(0x4001f0n, 24);
    elf.writeBigUInt64LE(64n, 32);
    elf.writeUInt16LE(64, 52);
    elf.writeUInt16LE(56, 54);
    elf.writeUInt16LE(3, 56);
    const segment = (i, type, offset, length) => {
        elf.writeUInt32LE(type, i);
        elf.writeUInt32LE(type === 1 ? 5 : 4, i + 4);
        elf.writeBigUInt64LE(BigInt(offset), i + 8);
        elf.writeBigUInt64LE(BigInt(0x400000 + offset), i + 16);
        elf.writeBigUInt64LE(BigInt(length), i + 32);
        elf.writeBigUInt64LE(BigInt(length), i + 40);
    };
    segment(64, 1, 0, elf.length);
    segment(120, 3, 240, elf.write(loader + '\0', 240));
    segment(176, 2, 288, 96);
    const libraries = ['libc.so.6', 'libwebkit2gtk-4.1.so.0', 'libgtk-3.so.0'];
    const names = '\0' + libraries.join('\0') + '\0';
    elf.write(names, 384);
    const tags = [[5, 0x400180], [10, names.length], ...libraries.map(name => [1, names.indexOf(name)])];
    tags.forEach(([tag, value], i) => {
        elf.writeBigUInt64LE(BigInt(tag), 288 + 16 * i);
        elf.writeBigUInt64LE(BigInt(value), 296 + 16 * i);
    });
    return elf;
}

test('a renamed x64 binary, truncated header or musl loader cannot pass for a Pi host', () => {
    const elf = host();
    checkHost(elf);
    elf.writeUInt16LE(0x3e, 18);
    assert.throws(() => checkHost(elf), /AArch64/);
    assert.throws(() => checkHost(elf.subarray(0, 7)), /AArch64/);
    const musl = host('/lib/ld-musl-aarch64.so.1');
    assert.throws(() => checkHost(Buffer.concat([musl, Buffer.from('/lib/ld-linux-aarch64.so.1\0')])), /ld-linux/);
});

test('only dynamic dependencies in a valid string table satisfy the Debian requirements', () => {
    const elf = host();
    elf.writeBigUInt64LE(1n, 296 + 16 * 3); // Replace the WebKit reference with libc, leave the string intact.
    assert.throws(() => checkHost(elf), /DT_NEEDED libwebkit2gtk/);
    elf.writeBigUInt64LE(384n, 296); // A file offset is not the virtual address of DT_STRTAB.
    assert.throws(() => checkHost(elf), /string table/);
    elf.writeBigUInt64LE(2n ** 63n, 32);
    assert.throws(() => checkHost(elf), /beyond the file/);
});

test('the dynamic program header must describe the actual in-memory table', () => {
    const elf = host();
    elf.writeBigUInt64LE(0x400121n, 176 + 16);
    assert.throws(() => checkHost(elf), /Unmapped PT_DYNAMIC/);
    elf.writeBigUInt64LE(0x400120n, 176 + 16);
    elf.writeBigUInt64LE(7n, 288 + 16 * 5);
    assert.throws(() => checkHost(elf), /Unterminated PT_DYNAMIC/);
});

test('a valid Pi package stages the app and keeps opt-in labwc configuration outside the installer', t => {
    const root = fs.mkdtempSync(join(import.meta.dirname, 'package-'));
    t.after(() => fs.rmSync(root, { recursive: true, force: true }));
    const file = join(root, 'app');
    const work = join(root, 'work');
    fs.mkdirSync(file);
    fs.mkdirSync(work);
    fs.writeFileSync(join(file, 'museum'), host(), { mode: 0o755 });
    const { packager } = piDeb({ root, labwc: true });
    const make = name => packager.make({
        name, platform: 'linux', arch: 'arm64', work, file, project: { name: 'museum' },
        product: { executable: 'museum', name: 'Museum', version: '1.0.0' },
        run(argv) {
            assert.equal(argv[0], 'dpkg-deb');
            const staged = argv.at(-2);
            assert.deepEqual(fs.readdirSync(staged).sort(), ['DEBIAN', 'usr']);
            const control = fs.readFileSync(join(staged, 'DEBIAN/control'), 'utf8');
            assert.match(control, /^Architecture: arm64$/m);
            assert.match(control, /^Depends: libwebkit2gtk-4\.1-0 \(>= 2\.40\), libgtk-3-0$/m);
            assert.deepEqual(fs.readdirSync(join(staged, 'usr/lib/museum')), ['museum']);
        },
    });
    for (const name of ['.', '..', '../escape', 'a\\escape', '']) assert.throws(() => make(name), /package name/);
    const [deb, snippet] = make('museum-linux-arm64');
    assert.equal(deb, join(work, 'museum-linux-arm64.deb'));
    assert.equal(fs.readFileSync(snippet, 'utf8'), autostart('', '--enable', 'museum'));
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
