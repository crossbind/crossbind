import fs from 'node:fs';
import path from 'node:path';
import { copyPage, localPage } from '../page.mjs';
import { addFlags, addSource, buildAdd, wasmCompiler } from '../wasm.mjs';

// Keep the freestanding package usable without the C++/Rust toolchain.
const enabled = process.env.EXTENSION_BINDINGS === '1';
export const outDir = enabled ? 'dist/offline' : 'dist';
const defaults = ['manifest.json', 'popup.html', 'popup.js', 'worker.js'];
const demo = path.join(import.meta.dirname, 'page');
const outputs = ['crossbind.js', 'crossbind.wasm'];
const inputs = [
    'package.json', 'crossbind.config.mjs', 'crossbind.cargo.lock', 'build.mjs',
    'src/native/echo.cpp', 'src/native/echo.h', 'src/native/echo.rs',
];

function reviewArchive(directory, { work, run }, archive, { files, bindings, project, buildAdder }) {
    using temporary = fs.mkdtempDisposableSync(path.join(work, 'review-'));
    const review = temporary.path;
    copyPage(directory, review, files);
    const instructions = ['The listed page assets are copied into the extension without compilation.', ''];
    const members = ['BUILD.txt', ...files];
    if (buildAdder) {
        const info = run([wasmCompiler(), '--version'], { isRead: true }).split('\n')[0];
        const version = info.match(/clang version [\w.]+/)?.[0] ?? 'clang++';
        const revision = info.match(/\b[0-9a-f]{40}\b/)?.[0];
        instructions.push(
            'Use LLVM (' + [version, revision].filter(Boolean).join(', ') + ') with wasm-ld on PATH.',
            'To rebuild the WebAssembly file, run this command from the unpacked directory.',
            ['clang++', ...addFlags, 'add.cpp', '-o', 'add.wasm'].join(' '),
            '',
        );
        fs.copyFileSync(addSource, path.join(review, 'add.cpp'));
        members.push('add.cpp');
    }
    if (bindings) {
        instructions.push(
            'To rebuild the generated binding files with this crossbind checkout and its locked dependencies,',
            'place bindings/ under e2e/platform-web/ next to page.mjs. From that bindings directory run',
            '../../../node_modules/.bin/crossbind build',
            'Copy dist/offline/crossbind.js and dist/offline/crossbind.wasm into the extension under bindings/.',
            '',
        );
        copyPage(project, path.join(review, 'bindings'), inputs);
        members.push(...inputs.map(file => 'bindings/' + file));
    }
    fs.writeFileSync(path.join(review, 'BUILD.txt'), instructions.join('\n'));
    run(['zip', '-qX', 'source.zip', ...members], { in: review });
    fs.renameSync(path.join(review, 'source.zip'), path.join(work, archive));
}

// Check the policy and file references that actually ship, including after browser-specific edits.
function validate(manifest, files) {
    const policy = manifest?.content_security_policy?.extension_pages;
    const directives = new Map();
    for (const rule of typeof policy === 'string' ? policy.split(';') : []) {
        const [directive, ...values] = rule.trim().split(/\s+/);
        const key = directive.toLowerCase();
        if (!key) continue;
        if (directives.has(key)) throw new Error('Duplicate CSP directive: ' + key);
        directives.set(key, values);
    }
    const scripts = directives.get('script-src');
    if (!scripts?.includes("'wasm-unsafe-eval'")) throw new Error("WebAssembly needs 'wasm-unsafe-eval' in script-src.");
    const onlySelf = key => directives.get(key)?.join(' ') === "'self'";
    if (scripts.length !== 2 || !scripts.includes("'self'") || !onlySelf('connect-src')
        || ['worker-src', 'script-src-elem'].some(key => directives.has(key) && !onlySelf(key))) {
        throw new Error('Offline extensions require package-only script-src and connect-src.');
    }
    const background = manifest.background;
    const worker = background?.service_worker;
    const page = background?.scripts;
    if (manifest.manifest_version !== 3 || (worker !== undefined) === (page !== undefined) ||
        (page !== undefined && (!Array.isArray(page) || !page.length))) {
        throw new Error('Expected an MV3 manifest with one background entry type.');
    }
    for (const file of [manifest.action?.default_popup, ...(page ?? [worker])]) {
        if (typeof file !== 'string' || !files.includes(file)) throw new Error('Missing packaged extension entry: ' + file);
    }
}

export function webExtension({
    name, root, source = demo, files: selected = defaults, adapt, sources = false, bindings = source === demo && enabled,
    project = path.resolve(import.meta.dirname, '../bindings'), bundle, background = 'service_worker', buildAdder = source === demo,
}) {
    if (!Array.isArray(selected) || !selected.includes('manifest.json')) throw new Error('Include manifest.json in the extension files.');
    const files = [...selected];
    if (bindings && !files.includes('bindings.js')) files.push('bindings.js');
    const collision = files.find(file => typeof file === 'string' && (
        /^(?:build\.txt|package\.zip|source\.zip)(?:\/|$)/i.test(file)
        || (buildAdder && /^add\.(?:wasm|cpp)(?:\/|$)/i.test(file)) || (bindings && /^bindings(?:\/|$)/i.test(file))));
    if (collision) throw new Error('Reserved extension file: ' + collision);
    return localPage({
        name, root, source: path.resolve(root, source), files,
        prepare(directory, context) {
            const { work, run } = context;
            const file = path.join(directory, 'manifest.json');
            const manifest = JSON.parse(fs.readFileSync(file, 'utf8'));
            const output = adapt ? adapt(manifest) : manifest;
            validate(output, files);
            if (!Object.hasOwn(output.background, background)) throw new Error('Expected background.' + background + ' for ' + name);
            const members = [...files];
            for (const asset of files.filter(item => /\.wasm$/i.test(item))) {
                if (!WebAssembly.validate(fs.readFileSync(path.join(directory, asset)))) throw new Error('Invalid packaged Wasm: ' + asset);
            }
            if (bindings) {
                if (output.background.service_worker && output.background.service_worker !== 'worker.js') {
                    throw new Error('The bindings.js entry loads worker.js.');
                }
                const target = path.join(directory, 'bindings');
                copyPage(path.join(project, 'dist/offline'), target, outputs);
                if (!WebAssembly.validate(fs.readFileSync(path.join(target, 'crossbind.wasm')))) {
                    throw new Error('Invalid crossbind.wasm. Run node e2e/platform-web/bindings/run.mjs first.');
                }
                members.push(...outputs.map(asset => 'bindings/' + asset));
                if (output.background.scripts) output.background.scripts.push('bindings/crossbind.js', 'bindings.js');
                else output.background.service_worker = 'bindings.js';
                validate(output, members);
            }
            if (adapt || bindings) fs.writeFileSync(file, JSON.stringify(output, null, 4) + '\n');
            if (buildAdder) {
                fs.writeFileSync(path.join(directory, 'add.wasm'), buildAdd({ work, run }));
                members.push('add.wasm');
            }
            if (bundle) return bundle(directory, context, members);

            // Always create fresh archives. Keep the review files out of the installable bundle.
            run(['zip', '-qX', 'package.zip', ...members], { in: directory });
            fs.renameSync(path.join(directory, 'package.zip'), path.join(work, name + '.zip'));
            const extra = { [name + '.zip']: name + '.zip' };
            if (sources) {
                const archive = name + '-source.zip';
                reviewArchive(directory, { work, run }, archive, { files, bindings, project, buildAdder });
                extra[archive] = archive;
            }
            return extra;
        },
    });
}
