import fs from 'node:fs';
import { createRequire } from 'node:module';
import path from 'node:path';
import { isUint8Array } from 'node:util/types';

const reserved = /^(?:aux|con|nul|prn|com[1-9]|lpt[1-9])(?:\.|$)/i;
const portable = part => /^\w[\w.-]*$/.test(part) && !part.endsWith('.') && !reserved.test(part);

// Only named, portable, package-relative paths. A link in any component could bring in a file
// from outside the page, even if its final component is a plain file.
export function checkFiles(page, files) {
    if (!Array.isArray(files) || !files.length) throw new Error('An offline page needs a list of files.');
    if (!fs.lstatSync(page, { throwIfNoEntry: false })?.isDirectory()) throw new Error(`Missing page directory: ${page}`);
    const seen = new Set();
    for (const file of files) {
        const parts = typeof file === 'string' && file.split('/');
        if (!parts || !parts.every(portable)) throw new Error(`Invalid page path: ${file}`);
        if (seen.has(file.toLowerCase())) throw new Error(`Duplicate page path: ${file}`);
        seen.add(file.toLowerCase());
        let source = page;
        for (const [index, part] of parts.entries()) {
            source = path.join(source, part);
            const stat = fs.lstatSync(source, { throwIfNoEntry: false });
            if (index === parts.length - 1 ? !stat?.isFile() : !stat?.isDirectory()) {
                throw new Error(`Missing or unsafe page file: ${file}`);
            }
        }
    }
}

export function copyPage(page, directory, files) {
    checkFiles(page, files);
    const existing = fs.lstatSync(directory, { throwIfNoEntry: false });
    if (!existing) fs.mkdirSync(directory);
    else if (!existing.isDirectory() || fs.readdirSync(directory).length) throw new Error(`Expected an empty page folder: ${directory}`);
    for (const file of files) {
        const target = path.join(directory, file);
        fs.mkdirSync(path.dirname(target), { recursive: true });
        fs.copyFileSync(path.join(page, file), target, fs.constants.COPYFILE_EXCL);
    }
}

// Resolve the module only after checking the template. A completed page without a
// marker needs no module, and an invalid template should never trigger a compiler.
export async function embedWasm(file, bytes) {
    const template = fs.lstatSync(file, { throwIfNoEntry: false });
    if (!template?.isFile()) throw new Error(`Missing or unsafe Wasm template: ${file}`);
    const source = fs.readFileSync(file, 'utf8');
    const marker = '/* crossbind.wasm */';
    const first = source.indexOf(marker);
    if (first === -1) {
        if (bytes === undefined) return;
        throw new Error(`Missing Wasm slot in ${file}`);
    }
    if (source.lastIndexOf(marker) !== first) throw new Error(`Duplicate Wasm slot in ${file}`);
    const wasm = typeof bytes === 'function' ? await bytes() : bytes;
    if (!isUint8Array(wasm) || !WebAssembly.validate(wasm)) throw new Error(`Invalid Wasm module for ${file}`);
    // A build hook may replace the path while producing the module. Never
    // truncate a replacement or follow a link to a different file.
    const result = source.replace(marker, wasm.join(','));
    const output = fs.openSync(file, fs.constants.O_WRONLY | fs.constants.O_NOFOLLOW | fs.constants.O_NONBLOCK);
    try {
        const target = fs.fstatSync(output);
        if (target.dev !== template.dev || target.ino !== template.ino) throw new Error(`Replaced Wasm template: ${file}`);
        fs.ftruncateSync(output);
        fs.writeFileSync(output, result);
    } finally {
        fs.closeSync(output);
    }
}

// Static files use the same page API as a bundler. Omit source to use the project's own tool.
function staticPage(name, source, files) {
    return {
        tool: {
            owns: () => true,
            build: () => [process.execPath, path.join(import.meta.dirname, 'page-build.mjs'), name],
        },
        wraps: config => config?.localPage === name,
        wrap({ page }) {
            const directory = page.into('web-page');
            copyPage(source, directory, files);
            page.written(directory);
        },
    };
}

function pageName(id) {
    if (typeof id !== 'string' || !/^[a-z0-9][a-z0-9-]*$/.test(id) || reserved.test(id)) {
        throw new Error(`Invalid page name: ${id}`);
    }
    return id;
}

// Discovery only needs the descriptor. Resolve the binding when selecting a
// target, after the platform providers (which themselves import this kit) load.
let binding;
const pageTarget = () => binding ??= createRequire(import.meta.url)('../config/targets.js').web;

export function localPage({ name, folder = name, source, root = source, files, prepare }) {
    pageName(name);
    if (typeof folder !== 'function') pageName(folder);
    let forms;
    return {
        contract: 13, name, root,
        ...(source && { integration: staticPage(name, source, files) }),
        outputs: {
            [name]: {
                runsOn({ platform, arch, threading }) {
                    const web = pageTarget();
                    return platform === web.platform && arch === web.arch && threading === web.threading;
                },
                page: true,
                get forms() { return forms ??= { [pageTarget().platform]: [name] }; },
                async assemble(context) {
                    // Rebuild only this output's private staging directory. Crossbind owns publication.
                    const output = typeof folder === 'function' ? pageName(folder(context)) : folder;
                    const directory = path.join(context.work, output);
                    fs.rmSync(directory, { recursive: true, force: true });
                    copyPage(context.page, directory, files);
                    const extra = await prepare?.(directory, context);
                    return { ...extra, [output]: { name: output, form: name } };
                },
            },
        },
    };
}
