import fs from 'node:fs';
import path from 'node:path';
import { localPage } from 'crossbind/kit';
import { tizen, webos } from '@crossbind/extension-tv';

const root = import.meta.dirname;
const files = ['index.html', 'tv.js'];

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

const options = {
    root: path.resolve(root, '../..'), source: null, files, icon: 'app-publish/icon.png',
    prepare(directory) {
        if (![undefined, '0', '1'].includes(process.env.TV_BINDINGS)) throw new Error('Set TV_BINDINGS to 0 or 1.');
        if (process.env.TV_BINDINGS === '1') {
            embedBindings(directory);
            return { files: ['native.js'] };
        }
    },
};

export default {
    platforms: ['wasm'],
    output: 'tv',
    outDir: 'dist',
    extensions: [
        localPage({ name: 'tv', source: root, files }),
        tizen({ ...options, manifest: 'platform-web/tv/config.xml', archive: 'offline-tv-unsigned.wgt' }),
        webos({ ...options, manifest: 'platform-web/tv/appinfo.json' }),
    ],
};
