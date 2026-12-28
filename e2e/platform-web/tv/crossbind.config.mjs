import fs from 'node:fs';
import path from 'node:path';
import { iconPng } from 'crossbind/kit';
import { localPage } from '../page.mjs';

const root = import.meta.dirname;
const files = ['index.html', 'tv.js'];
const icon = new URL('../../app-publish/icon.png', import.meta.url);

// Build ../bindings first. Keep the ES5 probe separate so older engines can
// report which features are missing without parsing the generated loader.
function embedBindings(directory) {
    const read = name => {
        const file = path.join(root, '../bindings/dist/offline', name);
        if (!fs.lstatSync(file, { throwIfNoEntry: false })?.isFile()) {
            throw new Error('Missing or unsafe ' + name + '. Run node e2e/platform-web/bindings/run.mjs first.');
        }
        return fs.readFileSync(file);
    };
    const wasm = read('crossbind.wasm');
    if (!WebAssembly.validate(wasm)) throw new Error('The offline TV needs valid crossbind.wasm bytes.');
    const script = read('crossbind.js') + '\n;window.tvWasm = "' + wasm.toString('base64') + '";\n';
    fs.writeFileSync(path.join(directory, 'native.js'), script);
    const page = path.join(directory, 'index.html');
    const html = fs.readFileSync(page, 'utf8');
    const marked = html.replace('<script src="./tv.js"', '<script data-native src="./tv.js"');
    if (marked === html) throw new Error('Expected the TV page to load ./tv.js.');
    fs.writeFileSync(page, marked);
}

function stage(directory, manifest, size) {
    if (![undefined, '0', '1'].includes(process.env.TV_BINDINGS)) throw new Error('Set TV_BINDINGS to 0 or 1.');
    const source = path.join(root, manifest);
    if (!fs.lstatSync(source, { throwIfNoEntry: false })?.isFile()) throw new Error('Missing or unsafe ' + manifest);
    fs.copyFileSync(source, path.join(directory, manifest));
    fs.writeFileSync(path.join(directory, 'icon.png'), iconPng(icon, size));
    if (process.env.TV_BINDINGS === '1') embedBindings(directory);
}

// A fresh, unsigned widget for offline inspection. The SDK and a certificate profile
// are still needed to sign a package for an actual TV.
function tizen(directory, { work, run }) {
    stage(directory, 'config.xml', 117);
    const archive = 'offline-tv-unsigned.wgt';
    const entries = fs.readdirSync(directory).sort();
    const result = path.join(directory, archive);
    const options = { in: directory, env: { ZIPOPT: '', UNZIPOPT: '', UNZIP: '', ZIPINFO: '', ZIPINFOOPT: '' } };
    let packed;
    try {
        run(['zip', '-qX', archive, ...entries], options);
        if (!fs.lstatSync(result, { throwIfNoEntry: false })?.isFile()) throw new Error('Missing ' + archive);
        run(['unzip', '-tqq', archive], options);
        packed = run(['unzip', '-Z1', archive], { ...options, isRead: true }).trim().split(/\r?\n/).sort();
    } catch (cause) {
        throw new Error('The unsigned Tizen widget needs working zip and unzip commands on PATH.', { cause });
    }
    if (entries.join('\n') !== packed.join('\n')) throw new Error('Unexpected files in ' + archive);
    fs.renameSync(result, path.join(work, archive));
    return { [archive]: archive };
}

function webos(directory, { work, run }) {
    let profile;
    try {
        profile = run(['ares-config', '-c'], { isRead: true });
    } catch (cause) {
        throw new Error('webOS needs ares-config and ares-package on PATH from @webos-tools/cli.', { cause });
    }
    if (profile.trim() !== 'Current profile set to tv') {
        throw new Error('webOS TV requires the tv profile of ares-config. Select it with ares-config -p tv.');
    }
    stage(directory, 'appinfo.json', 80);
    fs.writeFileSync(path.join(directory, 'largeIcon.png'), iconPng(icon, 130));
    // Never mistake an IPK left by an earlier invocation for this one's output.
    const fresh = fs.mkdtempSync(path.join(work, 'ipk-'));
    try {
        const app = JSON.parse(fs.readFileSync(path.join(directory, 'appinfo.json'), 'utf8'));
        if (!/^[a-z][a-z0-9.-]+$/.test(app.id) || !/^\d+\.\d+\.\d+$/.test(app.version)) {
            throw new Error('Invalid webOS TV package identity.');
        }
        const archive = app.id + '_' + app.version + '_all.ipk';
        try {
            run(['ares-package', '--no-minify', '--outdir', fresh, directory]);
        } catch (cause) {
            throw new Error('webOS TV packaging failed. Check ares-package on PATH from @webos-tools/cli.', { cause });
        }
        const result = path.join(fresh, archive);
        if (!fs.lstatSync(result, { throwIfNoEntry: false })?.isFile()) throw new Error('Expected ares-package to write ' + archive);
        const info = run(['ares-package', '--info', result], { isRead: true }).split(/\r?\n/).map(line => line.trim());
        for (const field of ['Package: ' + app.id, 'Version: ' + app.version, 'Architecture: all',
            'id: ' + app.id, 'version: ' + app.version, 'type: web', 'main: index.html']) {
            if (!info.includes(field)) throw new Error('Unexpected webOS TV archive. Expected ' + field);
        }
        fs.renameSync(result, path.join(work, archive));
        return { [archive]: archive };
    } finally {
        fs.rmSync(fresh, { recursive: true, force: true });
    }
}

export default {
    platforms: ['wasm'],
    output: 'tv',
    outDir: 'dist',
    extensions: [
        localPage({ name: 'tv', source: root, files }),
        localPage({ name: 'tizen', root, files, prepare: tizen }),
        localPage({ name: 'webos', root, files, prepare: webos }),
    ],
};
