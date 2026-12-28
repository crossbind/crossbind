import fs from 'node:fs';
import path from 'node:path';
import { copyPage, localPage } from '../page.mjs';
import { addFlags, addSource, buildAdd, wasmCompiler } from '../wasm.mjs';

// Keep the freestanding package usable without the C++/Rust toolchain.
const bindings = process.env.EXTENSION_BINDINGS === '1';
export const outDir = bindings ? 'dist/offline' : 'dist';
const files = ['manifest.json', 'popup.html', 'popup.js', 'worker.js', ...(bindings ? ['bindings.js'] : [])];
const project = path.resolve(import.meta.dirname, '../bindings');
const outputs = ['crossbind.js', 'crossbind.wasm'];
const inputs = [
    'package.json', 'crossbind.config.mjs', 'crossbind.cargo.lock', 'build.mjs',
    'src/native/echo.cpp', 'src/native/echo.h', 'src/native/echo.rs',
];

function reviewArchive(directory, { work, run }, archive) {
    using temporary = fs.mkdtempDisposableSync(path.join(work, 'review-'));
    const review = temporary.path;
    copyPage(directory, review, files);
    const info = run([wasmCompiler(), '--version'], { isRead: true }).split('\n')[0];
    const version = info.match(/clang version [\w.]+/)?.[0] ?? 'clang++';
    const revision = info.match(/\b[0-9a-f]{40}\b/)?.[0];
    const instructions = [
        'Use LLVM (' + [version, revision].filter(Boolean).join(', ') + ') with wasm-ld on PATH.',
        'To rebuild the WebAssembly file, run this command from the unpacked directory.',
        ['clang++', ...addFlags, 'add.cpp', '-o', 'add.wasm'].join(' '),
        '',
    ];
    fs.copyFileSync(addSource, path.join(review, 'add.cpp'));
    const members = ['BUILD.txt', ...files, 'add.cpp'];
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

export function webExtension({ name, root, adapt, sources = false }) {
    return localPage({
        name, root, source: path.join(import.meta.dirname, 'page'), files,
        prepare(directory, { work, run }) {
            const file = path.join(directory, 'manifest.json');
            const manifest = JSON.parse(fs.readFileSync(file, 'utf8'));
            const policy = manifest.content_security_policy?.extension_pages;
            const rules = policy?.split(';').map(rule => rule.trim().split(/\s+/));
            const directive = key => rules?.find(rule => rule[0] === key)?.slice(1);
            const scripts = directive('script-src');
            if (!scripts?.includes("'wasm-unsafe-eval'")) throw new Error("WebAssembly needs 'wasm-unsafe-eval' in script-src.");
            const connections = directive('connect-src');
            if (scripts.length !== 2 || !scripts.includes("'self'") || connections?.length !== 1 || connections[0] !== "'self'") {
                throw new Error('Offline extensions require package-only script-src and connect-src.');
            }
            if (manifest.manifest_version !== 3 || manifest.background?.service_worker !== 'worker.js') {
                throw new Error('Expected an MV3 manifest with a local worker.js');
            }
            const output = adapt ? adapt(manifest) : manifest;
            const members = [...files, 'add.wasm'];
            if (bindings) {
                const target = path.join(directory, 'bindings');
                copyPage(path.join(project, 'dist/offline'), target, outputs);
                if (!WebAssembly.validate(fs.readFileSync(path.join(target, 'crossbind.wasm')))) {
                    throw new Error('Invalid crossbind.wasm. Run node e2e/platform-web/bindings/run.mjs first.');
                }
                members.push(...outputs.map(asset => 'bindings/' + asset));
                if (output.background.scripts) output.background.scripts.push('bindings/crossbind.js', 'bindings.js');
                else output.background.service_worker = 'bindings.js';
            }
            if (adapt || bindings) fs.writeFileSync(file, JSON.stringify(output, null, 4) + '\n');
            fs.writeFileSync(path.join(directory, 'add.wasm'), buildAdd({ work, run }));

            // Always create fresh archives. Keep the review files out of the installable bundle.
            run(['zip', '-qX', 'package.zip', ...members], { in: directory });
            fs.renameSync(path.join(directory, 'package.zip'), path.join(work, name + '.zip'));
            const extra = { [name + '.zip']: name + '.zip' };
            if (sources) {
                const archive = name + '-source.zip';
                reviewArchive(directory, { work, run }, archive);
                extra[archive] = archive;
            }
            return extra;
        },
    });
}
