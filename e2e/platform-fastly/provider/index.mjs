import fs from 'node:fs';
import { join } from 'node:path';
import { compile } from './compile.mjs';

// These outputs compile standalone HTTP handlers. Neither exposes JS bindings or
// uses the archives for the built-in WASI preview 3 command and HTTP components.
function output(language, files) {
    return {
        runsOn: ({ platform, arch, machine, threading, buildType }) =>
            platform === 'fastly' && arch === 'wasm32' && machine?.variant === 'wasip1' && threading === 'st' && buildType === 'release',
        compiles: true,
        inputs({ project }) {
            const inputs = ['fastly.toml', ...files].map(file => join(project.root, file));
            for (const file of inputs) {
                if (!fs.lstatSync(file, { throwIfNoEntry: false })?.isFile()) throw new Error('Fastly needs a regular file at ' + file);
            }
            if (!/^[a-z0-9][a-z0-9-]*$/.test(project.name)) throw new Error('Invalid Fastly package name.');
            const name = fs.readFileSync(inputs[0], 'utf8').match(/^name\s*=\s*"([a-z0-9-]+)"\s*$/m)?.[1];
            if (name !== project.name) throw new Error('fastly.toml must name the crossbind project ' + project.name + '.');
            return inputs;
        },
        build: context => compile(language, context),
    };
}

export default function fastly() {
    return {
        name: 'fastly', contract: 13, root: import.meta.dirname,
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
        },
    };
}
