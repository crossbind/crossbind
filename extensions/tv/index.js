import fs from 'node:fs';
import path from 'node:path';
import { checkFiles, iconPng, localPage } from 'crossbind/kit';
import { widget } from './src/tizen.js';
import { ipk } from './src/webos.js';

// ares-package reads the entire directory. A hook must declare every new file,
// and must not be able to add a link, even as an unlisted sibling.
function checkPage(directory, files) {
    checkFiles(directory, files);
    const members = new Set(files);
    for (const item of fs.readdirSync(directory, { recursive: true, withFileTypes: true })) {
        if (item.isDirectory()) continue;
        const file = path.relative(directory, path.join(item.parentPath, item.name)).split(path.sep).join('/');
        if (!item.isFile() || !members.has(file)) throw new Error('Unexpected TV page file: ' + file);
        if (/\.wasm$/i.test(file) && !WebAssembly.validate(fs.readFileSync(path.join(directory, file)))) {
            throw new Error('Invalid TV Wasm file: ' + file);
        }
    }
}

function television(name, manifestName, pack, {
    root = process.cwd(), source = 'src', files = ['index.html'], manifest = manifestName, icon, prepare,
}) {
    if (typeof root !== 'string' || !path.isAbsolute(root)) throw new Error('Supply an absolute TV project root.');
    if (source !== null && (typeof source !== 'string' || !source)) throw new Error('Supply a TV source directory or null for a bundler.');
    if (!Array.isArray(files) || !files.length) throw new Error('Supply the TV page files.');
    const selected = [...files];
    return localPage({
        name, root: import.meta.dirname, source: source === null ? null : path.resolve(root, source), files: selected,
        async prepare(directory, context) {
            checkFiles(root, [manifest, ...(icon === undefined ? [] : [icon])]);
            const config = path.join(directory, manifestName);
            fs.copyFileSync(path.join(root, manifest), config, fs.constants.COPYFILE_EXCL);
            const extra = await prepare?.(directory, context);
            const members = [...selected, manifestName, ...(extra?.files ?? [])];
            checkPage(directory, members);
            const text = fs.readFileSync(config, 'utf8');
            const requireFile = file => {
                if (typeof file !== 'string' || !members.includes(file)) throw new Error('Missing packaged TV asset: ' + file);
            };
            const addIcon = (file, size) => {
                if (icon !== undefined) {
                    const expected = size === 130 ? 'largeIcon.png' : 'icon.png';
                    if (file !== expected) throw new Error('Expected the generated TV icon to be named ' + expected);
                    fs.writeFileSync(path.join(directory, expected), iconPng(path.join(root, icon), size), { flag: 'wx' });
                    members.push(expected);
                }
                requireFile(file);
            };
            return pack({ directory, context, text, members, requireFile, addIcon });
        },
    });
}

export function tizen({ archive = 'tv-unsigned.wgt', ...options } = {}) {
    return television('tizen', 'config.xml', widget(archive), options);
}

export function webos(options = {}) {
    return television('webos', 'appinfo.json', ipk, options);
}

export default tizen;
