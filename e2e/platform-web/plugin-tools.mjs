import fs from 'node:fs';
import path from 'node:path';
import { embedAdd, wasmCompiler } from './wasm.mjs';

// Compilation runs in a temporary directory. Resolve the tool before changing
// directories and keep launcher symlinks such as node_modules/.bin/vsce intact.
export function executable(command, hint) {
    const direct = path.isAbsolute(command) || path.basename(command) !== command;
    const search = direct ? [path.resolve(command)] : (process.env.PATH ?? '').split(path.delimiter)
        .filter(Boolean).map(dir => path.resolve(dir, command));
    for (const file of search) {
        try {
            fs.accessSync(file, fs.constants.X_OK);
            if (fs.statSync(file).isFile()) return file;
        } catch {
            // A missing or inaccessible PATH entry must not hide a later executable.
        }
    }
    throw new Error(`Cannot find an executable for ${command}. ${hint}`);
}

export function pluginCompiler(command = wasmCompiler()) {
    return executable(command, 'Set WASM_CXX to a working clang++ with wasm-ld, or put the Emscripten SDK on PATH.');
}

export function embedPlugin(file, { work, run }) {
    embedAdd(file, {
        work,
        run: ([compiler, ...args], options) => run([pluginCompiler(compiler), ...args], options),
    });
}
