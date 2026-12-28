import fs from 'node:fs';
import path from 'node:path';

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

export function localPage({ name, folder = name, source, root = source, files, prepare }) {
    for (const id of [name, folder]) {
        if (typeof id !== 'string' || !/^[a-z0-9][a-z0-9-]*$/.test(id) || reserved.test(id)) {
            throw new Error(`Invalid page name: ${id}`);
        }
    }
    return {
        contract: 13, name, root,
        ...(source && { integration: staticPage(name, source, files) }),
        outputs: {
            [name]: {
                runsOn: ({ platform, arch, threading }) => platform === 'wasm' && arch === 'wasm32' && threading === 'st',
                page: true, forms: { wasm: [name] },
                async assemble(context) {
                    // Rebuild only this output's private staging directory. Crossbind owns publication.
                    const directory = path.join(context.work, folder);
                    fs.rmSync(directory, { recursive: true, force: true });
                    copyPage(context.page, directory, files);
                    const extra = await prepare?.(directory, context);
                    return { ...extra, [folder]: { name: folder, form: name } };
                },
            },
        },
    };
}
