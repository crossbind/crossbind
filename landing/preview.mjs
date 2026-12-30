import { existsSync, readFileSync } from 'node:fs';
import { extname, resolve } from 'node:path';
import preact from '@preact/preset-vite';
import { build } from 'vite';
import { CODES } from '../app/system-texts.mjs';
import { hostScript, studioFiles } from '../extensions/app/src/web/assets.js';
import { SAMPLE_LIST } from '../tooling/learn/src/sampleList.js';
import { samplePrebuilt } from './src/demos.js';
import { shareFiles } from './src/share/files.mjs';

const root = resolve(import.meta.dirname, '..');
const version = dir => JSON.parse(readFileSync(resolve(root, dir, 'package.json'), 'utf8')).version;
const pages = [
    { id: 'lab', name: 'crossbind Lab', html: 'app/index.html', languages: CODES },
    { id: 'notes', name: 'Field notes', html: 'examples/native-ui/index.html' },
    { id: 'catalog', name: 'Catalog', html: 'landing/src/catalog/index.html', languages: CODES },
    { id: 'playground', name: 'Playground', html: 'landing/src/playground/DeviceOutput.html', playground: true },
    { id: 'share', name: 'Shared build', html: 'landing/src/share/Device.html', shared: true },
];

// Production uses the same published samples as the site's editor. A local
// checkout can also use the three public files of each built Lab sample.
function catalogue(files, dev) {
    const samples = {};
    for (const { id } of SAMPLE_LIST) {
        const built = samplePrebuilt(id);
        if (built) {
            const { script, wasm, imports } = built;
            samples[id] = { script, wasm, imports };
        } else if (dev) {
            const dir = resolve(root, 'app/public/samples', id);
            const base = '/preview/samples/' + id + '/';
            const names = { script: 'sample.js', wasm: 'sample.wasm', imports: 'imports.json' };
            if (!Object.values(names).every(file => existsSync(resolve(dir, file)))) continue;
            samples[id] = {};
            for (const [key, file] of Object.entries(names)) {
                files?.set(base + file, readFileSync(resolve(dir, file)));
                samples[id][key] = base + file;
            }
        }
    }
    return samples;
}

// Guest code is loaded as a blob inside an opaque frame. Keep every dependency
// inside this module so the frame needs no network access or same-origin grant.
export async function guestSource() {
    const result = await build({
        root, configFile: false, publicDir: false, envDir: false, logLevel: 'warn',
        build: {
            write: false, copyPublicDir: false, modulePreload: false,
            lib: { entry: resolve(root, 'landing/src/playground/guest.js'), formats: ['es'], fileName: 'guest' },
            rolldownOptions: { preserveEntrySignatures: 'strict', output: { codeSplitting: false } },
        },
    });
    const { output } = Array.isArray(result) ? result[0] : result;
    const [guest] = output;
    if (output.length !== 1 || guest.imports.length || !guest.exports.includes('start')) {
        throw new Error('The Playground guest must be a single standalone module.');
    }
    return guest.code;
}

// The page API comes from the studio's synchronous host script.
function pagePlugin(guest) {
    return {
        name: 'crossbind-demo-pages',
        enforce: 'pre',
        resolveId(id) {
            if (id === '/crossbind.js') return '\0studio-host';
            if (id === 'virtual:playground-guest') return '\0playground-guest';
            if (id === 'preact' || id.startsWith('preact/')) {
                return this.resolve(id, resolve(root, 'landing/index.html'), { skipSelf: true });
            }
        },
        load(id) {
            if (id === '\0studio-host') return '';
            if (id === '\0playground-guest') return 'export default ' + JSON.stringify(guest);
        },
        transformIndexHtml: {
            order: 'pre',
            handler(html) {
                return html.replace('src="/src/main.jsx"', 'src="/app/src/main.jsx"');
            },
        },
    };
}

export async function previewFiles(dev = false) {
    const files = shareFiles();
    const samples = JSON.stringify(catalogue(files, dev));
    const { output } = await build({
        root, base: '/preview/', configFile: false, publicDir: false, envDir: false, logLevel: 'warn',
        plugins: [preact(), pagePlugin(await guestSource())],
        define: {
            'process.env.CROSSBIND_PLATFORM': 'globalThis.__crossbind_preview_platform',
            __APP_VERSION__: JSON.stringify(version('app')),
            __CROSSBIND_VERSION__: JSON.stringify(version('core/crossbind')),
            __APP_PROJECTS__: false, __APP_E2E__: false, __APP_XR__: false, __APP_HYBRID_E2E__: false, __APP_GODOT__: false,
            'globalThis.__crossbind_site_samples': samples,
            'import.meta.env.CROSSBIND_LOCAL_SAMPLES': samples,
            'process.env.CROSSBIND_SITE_DEMO': 'true',
        },
        build: {
            write: false, copyPublicDir: false,
            rolldownOptions: { input: pages.map(page => resolve(root, page.html)) },
        },
    });
    files.set('/preview/host.js', await hostScript());
    for (const file of output) {
        const page = pages.find(item => item.html === file.fileName);
        if (!page) {
            files.set('/preview/' + file.fileName, file.code ?? file.source);
            continue;
        }
        const base = '/preview/' + page.id + '/';
        const entry = base + 'app/';
        const host = '<script src="/preview/host.js"></script>';
        files.set(entry + 'index.html', file.source.replace(/<meta charset="utf-8">/i, match => match + host));
        for (const [path, [, source]] of studioFiles(page, entry, base)) {
            files.set(path === base ? base + 'index.html' : path, source);
        }
        if (page.playground) {
            const path = base + 'studio.css';
            const docked = readFileSync(new URL('./src/playground/studio.css', import.meta.url), 'utf8');
            files.set(path, files.get(path) + '\n' + docked);
        }
    }
    return files;
}

const types = { '.js': 'text/javascript', '.css': 'text/css', '.html': 'text/html', '.json': 'application/json', '.woff2': 'font/woff2', '.wasm': 'application/wasm' };

export function previewDemos() {
    return {
        name: 'crossbind-device-previews',
        applyToEnvironment: env => env.name === 'client',
        config(_, { command }) {
            if (command === 'serve') {
                return { define: { 'import.meta.env.CROSSBIND_LOCAL_SAMPLES': JSON.stringify(catalogue(null, true)) } };
            }
        },
        configureServer(server) {
            let files;
            server.middlewares.use(async (req, res, next) => {
                const [path] = req.url.split('?');
                if (!path.startsWith('/preview/') && !path.startsWith('/share/')) return next();
                if (path === '/share/archive') return res.writeHead(503).end('Cloud authentication requires the deployed site.');
                const file = path.endsWith('/') ? path + 'index.html' : path;
                try {
                    files ??= previewFiles(true);
                    const source = (await files).get(file);
                    if (source === undefined) return res.writeHead(404).end();
                    res.setHeader('Content-Type', types[extname(file)] ?? 'application/octet-stream');
                    res.end(source);
                } catch (error) {
                    files = undefined;
                    next(error);
                }
            });
        },
        async generateBundle() {
            for (const [path, source] of await previewFiles()) {
                this.emitFile({ type: 'asset', fileName: path.slice(1), source });
            }
        },
    };
}
