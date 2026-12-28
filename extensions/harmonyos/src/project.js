import fs from 'node:fs';
import { isAbsolute, join } from 'node:path';
import { checkFiles, copyPage } from 'crossbind/kit';
import { cmake } from './cmake.js';

const cppFile = /\.(?:cc|cpp|cxx)$/;
const reserved = /^(?:aux|con|nul|prn|com[1-9]|lpt[1-9])$/i;

function file(value, pattern, label) {
    if (typeof value !== 'string' || !pattern.test(value)) throw new Error('Expected a HarmonyOS ' + label + ' file.');
    return value;
}

function list(paths, pattern, label) {
    if (!Array.isArray(paths)) throw new Error('Supply an array of HarmonyOS ' + label + ' files.');
    if (new Set(paths).size !== paths.length) throw new Error('Duplicate HarmonyOS ' + label + ' path.');
    return paths.map(path => file(path, pattern, label));
}

export function configure({ root = process.cwd(), name = 'entry', modules, headers = [], ets = [] }) {
    if (typeof root !== 'string' || !isAbsolute(root)) throw new Error('Supply an absolute HarmonyOS source root.');
    if (typeof name !== 'string' || !/^[a-z][a-z0-9_-]*$/.test(name) || reserved.test(name)) {
        throw new Error('Invalid HarmonyOS project name.');
    }
    if (!modules || typeof modules !== 'object' || Array.isArray(modules) || !Object.keys(modules).length) {
        throw new Error('Supply at least one HarmonyOS module.');
    }
    const configured = {};
    const names = new Set();
    for (const [id, spec] of Object.entries(modules)) {
        if (!/^[A-Za-z]\w*$/.test(id) || names.has(id.toLowerCase()) || reserved.test(id)) {
            throw new Error('Invalid or duplicate HarmonyOS module name: ' + id);
        }
        names.add(id.toLowerCase());
        const { bridge, cpp = [], rust, types } = spec ?? {};
        const sources = list(cpp, cppFile, 'C++');
        if (sources.includes(bridge)) throw new Error('The HarmonyOS bridge is already a source in ' + id);
        configured[id] = {
            bridge: file(bridge, cppFile, 'C++ bridge'),
            cpp: sources,
            ...(rust !== undefined && { rust: file(rust, /\.rs$/, 'Rust') }),
            types: file(types, /\.d\.ts$/, 'type declaration'),
        };
    }
    return {
        root, name, modules: configured,
        headers: list(headers, /\.(?:h|hh|hpp|hxx|inl)$/, 'header'),
        ets: list(ets, /\.ets$/, 'ArkTS'),
    };
}

// A bridge, header or declaration can be shared by several libraries.
function sources({ headers, modules }) {
    return [...new Set([...headers, ...Object.values(modules).flatMap(({ bridge, cpp, rust }) => [bridge, ...cpp, ...(rust ? [rust] : [])])])];
}

export function inputs(options) {
    if (!options) throw new Error('Supply the HarmonyOS project settings.');
    const { root, modules, ets } = options;
    const files = [...new Set([...sources(options), ...Object.values(modules).map(mod => mod.types), ...ets])];
    checkFiles(root, files);
    return files.map(path => join(root, path));
}

export function stage(project, options) {
    inputs(options);
    const { root, name, modules, ets } = options;
    const cpp = join(project, 'src/main/cpp');
    fs.mkdirSync(cpp, { recursive: true });
    copyPage(root, join(cpp, 'sources'), sources(options));
    fs.writeFileSync(join(cpp, 'CMakeLists.txt'), cmake(options), { flag: 'wx' });

    const json = (dir, file, data) => fs.writeFileSync(join(dir, file), JSON.stringify(data, null, 4) + '\n', { flag: 'wx' });
    const dependencies = {};
    const version = '1.0.0';
    for (const [id, { types }] of Object.entries(modules)) {
        const library = 'lib' + id;
        const dir = join(cpp, 'types', library);
        fs.mkdirSync(dir, { recursive: true });
        fs.copyFileSync(join(root, types), join(dir, 'index.d.ts'), fs.constants.COPYFILE_EXCL);
        json(dir, 'oh-package.json5', { name: library + '.so', version, types: './index.d.ts' });
        dependencies[library + '.so'] = 'file:./src/main/cpp/types/' + library;
    }
    json(project, 'oh-package.json5', { name, version, dependencies });
    json(project, 'build-profile.json5', {
        apiType: 'stageMode',
        buildOption: { externalNativeOptions: { path: './src/main/cpp/CMakeLists.txt', abiFilters: ['arm64-v8a'] } },
        targets: [{ name: 'default' }],
    });
    if (ets.length) {
        // Preserve relative imports below the common ArkTS source directory.
        const shared = ets[0].split('/').slice(0, -1);
        while (shared.length && !ets.every(file => file.startsWith(shared.join('/') + '/'))) shared.pop();
        const paths = ets.map(file => file.split('/').slice(shared.length).join('/'));
        copyPage(join(root, ...shared), join(project, 'src/main/ets'), paths);
    }
}
