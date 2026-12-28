import fs from 'node:fs';
import { join } from 'node:path';
import { compile, packPrebuilt } from './compile.js';

function checkPath(file, ending, label) {
    if (typeof file !== 'string' || !ending.test(file) || /[\\:\p{Cc}]/u.test(file)) {
        throw new Error('Expected a project-relative Fastly ' + label + ' file.');
    }
    for (const part of file.split('/')) {
        if (!part || part.startsWith('.') || part.toLowerCase() === 'node_modules' || /[. ]$/.test(part)) {
            throw new Error('Invalid Fastly input path ' + file);
        }
    }
    return file;
}

function input(root, file) {
    let path = root;
    const parts = file.split('/');
    for (const [i, part] of parts.entries()) {
        path = join(path, part);
        const stat = fs.lstatSync(path, { throwIfNoEntry: false });
        if (i === parts.length - 1 ? !stat?.isFile() : !stat?.isDirectory()) throw new Error('Fastly needs a regular file at ' + path);
    }
    return path;
}

// Only the top-level service identity applies to the archive. The Fastly CLI
// also parses the full manifest, including optional local server tables.
function checkManifest(file, name) {
    if (typeof name !== 'string' || !/^[a-z0-9][a-z0-9-]{0,85}$/.test(name)) throw new Error('Invalid Fastly package name.');
    const fields = new Map();
    for (const line of fs.readFileSync(file, 'utf8').split(/\r?\n/)) {
        if (/^\s*\[/.test(line)) break;
        if (/^\s*(?:#|$)/.test(line)) continue;
        if (/'''|"""/.test(line)) throw new Error('Use single-line values in fastly.toml.');
        const field = line.match(/^\s*(["']?)(manifest_version|name|language)\1\s*=\s*(.*?)\s*(?:#.*)?$/);
        if (!field) continue;
        const [, , key, value] = field;
        if (fields.has(key)) throw new Error('Duplicate fastly.toml field ' + key);
        fields.set(key, value);
    }
    const matches = (key, value) => [JSON.stringify(value), "'" + value + "'"].includes(fields.get(key));
    if (!matches('name', name)) throw new Error('fastly.toml must name the crossbind project ' + name + '.');
    if (fields.get('manifest_version') !== '3' || !matches('language', 'other')) {
        throw new Error('Expected manifest_version = 3 and language = "other" in fastly.toml.');
    }
}

// All three outputs package standalone preview 1 HTTP handlers without JS bindings.
function output(language, files) {
    const names = ['fastly.toml', ...files];
    if (new Set(names.map(file => file.normalize('NFC').toLowerCase())).size !== names.length) {
        throw new Error('Duplicate Fastly input paths for ' + language);
    }
    return {
        runsOn: ({ platform, arch, machine, threading, buildType }) =>
            platform === 'fastly' && arch === 'wasm32' && machine?.variant === 'wasip1' && threading === 'st' && buildType === 'release',
        compiles: true,
        inputs({ project }) {
            const inputs = names.map(file => input(project.root, file));
            checkManifest(inputs[0], project.name);
            return inputs;
        },
        build: language === 'wasm' ? packPrebuilt : context => compile(language, context),
    };
}

export default function fastly({ cpp = 'main.cpp', rust = 'main.rs', wasm, inputs = [] } = {}) {
    checkPath(cpp, /\.(?:cpp|cc|cxx)$/, 'C++');
    checkPath(rust, /\.rs$/, 'Rust');
    if (wasm !== undefined) checkPath(wasm, /\.wasm$/, '.wasm');
    if (!Array.isArray(inputs)) throw new Error('Fastly inputs must be a list of project-relative files.');
    const extra = inputs.map(file => checkPath(file, /./, 'source'));
    return {
        name: 'fastly', contract: 13, root: import.meta.dirname,
        options: { cpp, rust, inputs: extra, ...(wasm === undefined ? {} : { wasm }) },
        platform: {
            host: process.platform === 'darwin' ? 'macos' : 'linux',
            machines: { wasm32: { cpu: 'wasm32', os: 'fastly', variant: 'wasip1' } },
            threading: ['st'],
            toolchain() {
                return {
                    triple: 'wasm32-wasip1',
                    buildEnv: { CC: 'clang', CXX: 'clang++', LD: 'wasm-ld' },
                    compileFlags: ['--no-default-config', '--target=wasm32-wasip1', '-Oz', '-Wall', '-Werror', '-ffreestanding', '-fno-exceptions', '-fno-rtti'],
                    linkFlags: ['--no-entry', '--export=_start'],
                };
            },
        },
        outputs: {
            'fastly-cpp': output('cpp', [cpp, ...extra]),
            'fastly-rust': output('rust', [rust, 'Cargo.toml', 'Cargo.lock', ...extra]),
            ...(wasm === undefined ? {} : { 'fastly-wasm': output('wasm', [wasm]) }),
        },
    };
}
