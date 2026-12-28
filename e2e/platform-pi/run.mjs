// node e2e/platform-pi/run.mjs   (Docker build, then inspect the .deb with ar and tar)
import assert from 'node:assert/strict';
import { execFileSync } from 'node:child_process';
import { readFileSync } from 'node:fs';
import { join } from 'node:path';
import { fileURLToPath } from 'node:url';
import kiosk from './kiosk/package.json' with { type: 'json' };
import { checkHost } from '@crossbind/extension-raspberry-pi';

const cwd = join(import.meta.dirname, 'kiosk');
const { name } = kiosk;
export const deb = join(cwd, 'dist', name + '-linux-arm64.deb');

// Inspect the archive itself without unpacking, installing or executing its contents.
export function inspect(file = deb, { name = kiosk.name, version = kiosk.version, assets } = {}) {
    const part = name => execFileSync('ar', ['-p', file, name], { maxBuffer: 16 << 20 });
    const tar = (input, ...args) => execFileSync('tar', args, { input, maxBuffer: 16 << 20 });
    const read = (input, file) => tar(input, '-xJOf', '-', './' + file);
    const control = part('control.tar.xz');
    assert.deepEqual(tar(control, '-tJf', '-').toString().trim().split('\n'), ['./', './control']);
    const metadata = read(control, 'control').toString();
    assert.ok(metadata.includes('Package: ' + name + '\n'));
    assert.ok(metadata.includes('Version: ' + version + '\n'));
    assert.match(metadata, /^Architecture: arm64$/m);
    assert.match(metadata, /^Depends: libwebkit2gtk-4\.1-0 \(>= 2\.40\), libgtk-3-0(?:,|$)/m);

    const data = part('data.tar.xz');
    const listing = tar(data, '-tvJf', '-').toString();
    const root = 'usr/lib/' + name + '/';
    assert.ok(listing.split('\n').some(line => line.startsWith('-rwx') && line.endsWith('./' + root + name)));
    assert.ok(listing.includes('./usr/bin/' + name + ' -> ../lib/' + name + '/' + name));
    assert.ok(read(data, 'usr/share/applications/' + name + '.desktop').includes('Exec=' + name + '\n'));
    assert.doesNotMatch(listing, /\.\/(?:home|etc)\/|\/autostart/);
    checkHost(read(data, root + name));
    assert.ok(read(data, root + 'resources/host.hbc').length);
    const pageRoot = root + 'resources/page/';
    assets ??= {
        'index.html': readFileSync(join(import.meta.dirname, '../platform-web/tv/index.html')),
        'tv.js': Buffer.concat([readFileSync(join(import.meta.dirname, '../platform-web/tv/tv.js')), readFileSync(join(cwd, 'startup.js'))]),
    };
    const content = tar(data, '-tJf', '-').toString().split('\n')
        .filter(entry => entry.startsWith('./' + pageRoot) && !entry.endsWith('/')).map(entry => entry.slice(2 + pageRoot.length));
    assert.deepEqual(content.sort(), Object.keys(assets).sort());
    for (const [file, bytes] of Object.entries(assets)) {
        const page = read(data, pageRoot + file);
        assert.deepEqual(page, bytes);
        assert.doesNotMatch(page.toString(), /https?:\/\//);
    }
}

export function build(cwd) {
    const manifest = new URL(import.meta.resolve('crossbind/package.json'));
    const cli = fileURLToPath(new URL(JSON.parse(readFileSync(manifest, 'utf8')).bin.crossbind, manifest));
    execFileSync(process.execPath, [cli, 'build', '-p', 'linux', '-a', 'arm64'], {
        cwd, stdio: 'inherit', env: { ...process.env, CROSSBIND_RUNNER: 'docker' },
    });
}

if (import.meta.main) {
    build(cwd);
    inspect();
    console.log('PASS', deb);
}
