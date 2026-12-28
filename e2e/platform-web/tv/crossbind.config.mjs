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
    run(['zip', '-qX', archive, ...fs.readdirSync(directory).sort()], { in: directory });
    fs.renameSync(path.join(directory, archive), path.join(work, archive));
    return { [archive]: archive };
}

function webos(directory, { work, run }) {
    let profile;
    try {
        profile = run(['ares-config', '-c'], { isRead: true });
    } catch (cause) {
        throw new Error('webOS needs ares-config and ares-package on PATH from @webos-tools/cli.', { cause });
    }
    if (!/\stv\s*$/.test(profile)) throw new Error('webOS TV requires the tv profile of ares-config.');
    stage(directory, 'appinfo.json', 80);
    fs.writeFileSync(path.join(directory, 'largeIcon.png'), iconPng(icon, 130));
    // Never mistake an IPK left by an earlier invocation for this one's output.
    const fresh = fs.mkdtempSync(path.join(work, 'ipk-'));
    try {
        run(['ares-package', '--no-minify', '--outdir', fresh, directory]);
        const archive = 'dev.crossbind.offlinetv_1.0.0_all.ipk';
        const result = path.join(fresh, archive);
        if (!fs.lstatSync(result, { throwIfNoEntry: false })?.isFile()) throw new Error('Expected ares-package to write ' + archive);
        run(['ares-package', '--info', result], { isRead: true });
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
