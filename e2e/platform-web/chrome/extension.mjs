import fs from 'node:fs';
import path from 'node:path';
import { copyPage } from '../page.mjs';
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

function reviewInputs(directory, { run }, { project, buildAdder, bindings }) {
    const instructions = [];
    const members = [];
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
        fs.copyFileSync(addSource, path.join(directory, 'add.cpp'));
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
        copyPage(project, path.join(directory, 'bindings'), inputs);
        members.push(...inputs.map(file => 'bindings/' + file));
    }
    return { files: members, instructions };
}

// The adder and bindings are example inputs. The extension package itself only needs local files.
export function demoOptions({
    root, source = demo, files: selected = defaults, bindings = source === demo && enabled,
    project = path.resolve(import.meta.dirname, '../bindings'), buildAdder = source === demo,
}) {
    const files = [...selected];
    if (bindings && !files.includes('bindings.js')) files.push('bindings.js');
    return {
        root, source, files,
        prepare(directory, context, manifest) {
            const generated = [];
            if (bindings) {
                if (manifest.background.service_worker && manifest.background.service_worker !== 'worker.js') {
                    throw new Error('The bindings.js entry loads worker.js.');
                }
                copyPage(path.join(project, 'dist/offline'), path.join(directory, 'bindings'), outputs);
                generated.push(...outputs.map(asset => 'bindings/' + asset));
                if (manifest.background.scripts) manifest.background.scripts.push('bindings/crossbind.js', 'bindings.js');
                else manifest.background.service_worker = 'bindings.js';
            }
            if (buildAdder) {
                fs.writeFileSync(path.join(directory, 'add.wasm'), buildAdd(context), { flag: 'wx' });
                generated.push('add.wasm');
            }
            return {
                files: generated,
                review: (source, ctx) => reviewInputs(source, ctx, { project, buildAdder, bindings }),
            };
        },
    };
}
