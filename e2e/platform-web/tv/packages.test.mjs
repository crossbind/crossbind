import assert from 'node:assert/strict';
import { execFileSync, spawnSync } from 'node:child_process';
import fs from 'node:fs';
import path from 'node:path';
import test from 'node:test';
import { fileURLToPath } from 'node:url';
import config from './crossbind.config.mjs';
import { screen } from './screen.mjs';

const cwd = import.meta.dirname;
const manifest = new URL(import.meta.resolve('crossbind/package.json'));
const cli = fileURLToPath(new URL(JSON.parse(fs.readFileSync(manifest, 'utf8')).bin.crossbind, manifest));
const build = (output, env = {}) => execFileSync(process.execPath, [cli, 'build', '-o', output], {
    cwd, timeout: 30000, env: { ...process.env, ...env },
});

const bindings = process.env.TV_BINDINGS === '1';
const assets = ['index.html', 'tv.js', ...(bindings ? ['native.js'] : [])];

async function checkPage(read) {
    const html = read('index.html').toString();
    const script = read('tv.js').toString();
    assert.equal(html.replace(' data-native', ''), fs.readFileSync(path.join(cwd, 'index.html'), 'utf8'));
    assert.equal(script, fs.readFileSync(path.join(cwd, 'tv.js'), 'utf8'));
    const unsupported = screen(html, script, { validate: () => false });
    assert.equal(unsupported.scripts.length, 0);
    const page = screen(html, script, WebAssembly);
    assert.deepEqual(page.scripts.map(tag => tag.src), bindings ? ['./native.js'] : []);
    if (!bindings) return;
    await page.load(read('native.js').toString());
    assert.match(page.ids.features.textContent, /C\+\+ 42 · Rust 42/);
}

function checkIcon(png, size) {
    assert.equal(png.toString('ascii', 1, 4), 'PNG');
    assert.equal(png.readUInt32BE(16), size);
    assert.equal(png.readUInt32BE(20), size);
}

test('the unsigned Samsung widget contains only the TV page, its manifest and icon', () => {
    build('tizen');
    const archive = 'dist/offline-tv-unsigned.wgt';
    const read = file => execFileSync('unzip', ['-p', archive, file], { cwd });
    const entries = execFileSync('unzip', ['-Z1', archive], { cwd, encoding: 'utf8' });
    assert.deepEqual(entries.trim().split(/\r?\n/).sort(), ['config.xml', 'icon.png', ...assets].sort());
    const xml = read('config.xml');
    execFileSync('xmllint', ['--nonet', '--noout', '-'], { input: xml });
    assert.match(xml.toString(), /<tizen:profile name="tv-samsung"/);
    assert.match(xml.toString(), /<tizen:application id="([A-Za-z0-9]{10})\.OfflineTV" package="\1"/);
    assert.match(xml.toString(), /<content src="index.html"/);
    assert.match(xml.toString(), /<icon src="icon.png"/);
    checkIcon(read('icon.png'), 117);
    return checkPage(read);
});

const missing = ['ares-config', 'ares-package'].some(tool => spawnSync(tool, ['--version']).error?.code === 'ENOENT');
test('the LG CLI builds a TV IPK with the same offline page', { skip: missing && 'needs @webos-tools/cli on PATH' }, () => {
    build('webos');
    const id = 'dev.crossbind.offlinetv';
    const archive = 'dist/' + id + '_1.0.0_all.ipk';
    const info = execFileSync('ares-package', ['--info', archive], { cwd, encoding: 'utf8' });
    assert.ok(info.includes('Package: ' + id));
    assert.match(info, /Version: 1\.0\.0/);
    assert.match(info, /Architecture: all/);
    const input = execFileSync('ar', ['-p', archive, 'data.tar.gz'], { cwd });
    const root = 'usr/palm/applications/' + id + '/';
    const read = file => execFileSync('tar', ['-xzOf', '-', root + file], { input });
    const entries = execFileSync('tar', ['-tzf', '-'], { input, encoding: 'utf8' });
    const files = entries.trim().split(/\r?\n/).filter(name => !name.endsWith('/'));
    assert.deepEqual(files.sort(), [
        ...['appinfo.json', 'icon.png', 'largeIcon.png', ...assets].sort().map(name => root + name),
        'usr/palm/packages/' + id + '/packageinfo.json',
    ]);
    const app = JSON.parse(read('appinfo.json'));
    assert.equal(app.id, id);
    assert.equal(app.type, 'web');
    assert.equal(app.main, 'index.html');
    assert.equal(app.disableBackHistoryAPI, true);
    assert.deepEqual(app.requiredACG, []);
    checkIcon(read(app.icon), 80);
    checkIcon(read(app.largeIcon), 130);
    return checkPage(read);
});

test('neither packager can substitute a missing TV asset', async t => {
    const work = fs.mkdtempSync(path.join(cwd, 'fixture-'));
    t.after(() => fs.rmSync(work, { recursive: true, force: true }));
    const page = path.join(work, 'page');
    fs.mkdirSync(page);
    fs.copyFileSync(path.join(cwd, 'index.html'), path.join(page, 'index.html'));
    for (const { name, outputs } of config.extensions.slice(1)) {
        await assert.rejects(outputs[name].assemble({ page, work }), /Missing or unsafe page file: tv\.js/);
    }
});

test('rebuilding without bindings removes the previous loader from the archive and page', { skip: !bindings }, () => {
    for (const output of missing ? ['tizen'] : ['tizen', 'webos']) {
        const folder = path.join(cwd, 'dist', output);
        const native = path.join(folder, 'native.js');
        build(output);
        assert.ok(fs.existsSync(native));
        try {
            build(output, { TV_BINDINGS: '0', ZIPOPT: '-x tv.js' });
            assert.ok(!fs.existsSync(native));
            assert.doesNotMatch(fs.readFileSync(path.join(folder, 'index.html'), 'utf8'), /data-native/);
            const listing = output === 'tizen'
                ? execFileSync('unzip', ['-Z1', 'dist/offline-tv-unsigned.wgt'], { cwd, encoding: 'utf8' })
                : execFileSync('tar', ['-tzf', '-'], {
                    input: execFileSync('ar', ['-p', 'dist/dev.crossbind.offlinetv_1.0.0_all.ipk', 'data.tar.gz'], { cwd }),
                    encoding: 'utf8',
                });
            assert.doesNotMatch(listing, /native\.js/);
            assert.match(listing, /tv\.js/);
        } finally {
            build(output);
        }
        assert.ok(fs.existsSync(native));
    }
});

test('Tizen preserves its last widget on missing tools and stale archive entries', async t => {
    const { tizen } = config.extensions.find(item => item.name === 'tizen').outputs;
    const work = fs.mkdtempSync(path.join(cwd, 'fixture-'));
    t.after(() => fs.rmSync(work, { recursive: true, force: true }));
    const previous = path.join(work, 'offline-tv-unsigned.wgt');
    fs.writeFileSync(previous, 'previous');
    const assemble = run => tizen.assemble({ work, page: cwd, run });
    await assert.rejects(assemble(() => { throw new Error('ENOENT'); }), /zip and unzip/);
    let entries;
    await assert.rejects(assemble(([tool, flag, archive, ...files], options) => {
        if (tool === 'zip') {
            entries = files;
            fs.writeFileSync(path.join(options.in, archive), 'invalid');
        }
        if (flag === '-Z1') return [...entries, 'stale.js'].join('\n');
    }), /Unexpected files/);
    assert.equal(fs.readFileSync(previous, 'utf8'), 'previous');
});

test('webOS rejects a missing CLI, a non-TV profile and stale IPK output', async t => {
    const { webos } = config.extensions.find(item => item.name === 'webos').outputs;
    const work = fs.mkdtempSync(path.join(cwd, 'fixture-'));
    t.after(() => fs.rmSync(work, { recursive: true, force: true }));
    const assemble = run => webos.assemble({ work, page: cwd, run });
    await assert.rejects(assemble(() => { throw new Error('ENOENT'); }), /ares-package on PATH/);
    await assert.rejects(assemble(() => 'Current profile set to ose'), /requires the tv profile/);
    const stale = path.join(work, 'dev.crossbind.offlinetv_1.0.0_all.ipk');
    fs.writeFileSync(stale, 'previous');
    await assert.rejects(assemble(() => 'Current profile set to tv'), /Expected ares-package to write/);
    await assert.rejects(assemble(([tool]) => {
        if (tool === 'ares-config') return 'Current profile set to tv';
        throw new Error('ENOENT');
    }), /ares-package on PATH/);
    await assert.rejects(assemble(([tool, flag, , directory]) => {
        if (tool === 'ares-config') return 'Current profile set to tv';
        if (flag === '--info') return 'Package: other.app';
        fs.writeFileSync(path.join(directory, path.basename(stale)), 'wrong package');
    }), /Unexpected webOS TV archive/);
    assert.equal(fs.readFileSync(stale, 'utf8'), 'previous');
});
