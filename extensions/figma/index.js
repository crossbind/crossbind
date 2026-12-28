import fs from 'node:fs';
import path from 'node:path';
import { checkFiles, embedWasm, localPage } from 'crossbind/kit';

function wasmSource(root, wasm) {
    if (wasm === undefined || typeof wasm === 'function') return wasm;
    if (typeof wasm !== 'string' || !wasm) throw new Error('Supply a project-relative Wasm path or a function returning Wasm bytes.');
    return () => {
        checkFiles(root, [wasm]);
        return fs.readFileSync(path.join(root, wasm));
    };
}

export default function figma({
    root = process.cwd(), source = 'src', files = ['manifest.json', 'code.js', 'ui.html'], wasm,
} = {}) {
    if (typeof root !== 'string' || !path.isAbsolute(root)) throw new Error('Supply an absolute Figma project root.');
    if (typeof source !== 'string' || !source) throw new Error('Supply a Figma source directory.');
    if (!Array.isArray(files) || !files.includes('manifest.json')) throw new Error('Include manifest.json in the Figma files.');
    const produce = wasmSource(root, wasm);
    const selected = [...files];
    return localPage({
        name: 'figma', root: import.meta.dirname, source: path.resolve(root, source), files: selected,
        async prepare(directory, context) {
            const manifest = JSON.parse(fs.readFileSync(path.join(directory, 'manifest.json'), 'utf8'));
            for (const field of ['name', 'api']) {
                if (typeof manifest?.[field] !== 'string' || !manifest[field].trim()) {
                    throw new Error('Expected a nonempty string for Figma manifest.' + field);
                }
            }
            const { main, ui } = manifest;
            if (!selected.includes(main) || !selected.includes(ui) || new Set(['manifest.json', main, ui]).size !== 3) {
                throw new Error('Figma manifest.main and manifest.ui must name separate selected script and HTML files.');
            }
            // The plugin sandbox delegates Wasm to the UI frame. Only edit its staged copy.
            await embedWasm(path.join(directory, ui), produce && (() => produce(context)));
        },
    });
}
