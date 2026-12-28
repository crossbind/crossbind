import fs from 'node:fs';
import { join } from 'node:path';
import { compile, packPrebuilt } from './compile.mjs';

function input(root, file) {
    let path = root;
    const parts = file.split('/');
    for (const [i, part] of parts.entries()) {
        if (!part || part === '..') throw new Error('Invalid Fastly input path ' + file);
        path = join(path, part);
        const stat = fs.lstatSync(path, { throwIfNoEntry: false });
        if (i === parts.length - 1 ? !stat?.isFile() : !stat?.isDirectory()) throw new Error('Fastly needs a regular file at ' + path);
    }
    return path;
}

// All three outputs package standalone preview 1 HTTP handlers without JS bindings.
function output(language, files) {
    return {
        runsOn: ({ platform, arch, machine, threading, buildType }) =>
            platform === 'fastly' && arch === 'wasm32' && machine?.variant === 'wasip1' && threading === 'st' && buildType === 'release',
        compiles: true,
        inputs({ project }) {
            const inputs = ['fastly.toml', ...files].map(file => input(project.root, file));
            if (!/^[a-z0-9][a-z0-9-]*$/.test(project.name)) throw new Error('Invalid Fastly package name.');
            const name = fs.readFileSync(inputs[0], 'utf8').match(/^name\s*=\s*"([a-z0-9-]+)"\s*$/m)?.[1];
            if (name !== project.name) throw new Error('fastly.toml must name the crossbind project ' + project.name + '.');
            return inputs;
        },
        build: language === 'wasm' ? packPrebuilt : context => compile(language, context),
    };
}

export default function fastly({ wasm } = {}) {
    if (wasm !== undefined && (typeof wasm !== 'string' || !wasm.endsWith('.wasm') || /[\\:\0]/.test(wasm))) {
        throw new Error('Expected a project-relative Fastly .wasm file.');
    }
    return {
        name: 'fastly', contract: 13, root: import.meta.dirname,
        options: wasm === undefined ? {} : { wasm },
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
            'fastly-cpp': output('cpp', ['main.cpp']),
            'fastly-rust': output('rust', ['main.rs', 'Cargo.toml', 'Cargo.lock']),
            ...(wasm === undefined ? {} : { 'fastly-wasm': output('wasm', [wasm]) }),
        },
    };
}
