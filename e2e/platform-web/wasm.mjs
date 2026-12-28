import fs from 'node:fs';
import path from 'node:path';

export const addSource = path.join(import.meta.dirname, 'chrome/add.cpp');
export const addFlags = ['--target=wasm32', '-Oz', '-nostdlib', '-Wl,--no-entry,--export=add,--strip-all'];

// em++ on PATH also exposes the freestanding compiler beside Emscripten.
export function wasmCompiler() {
    if (process.env.WASM_CXX) return process.env.WASM_CXX;
    const suffix = process.platform === 'win32' ? '.exe' : '';
    const directories = (process.env.PATH ?? '').split(path.delimiter).filter(path.isAbsolute);
    const driver = directories.map(dir => path.join(dir, suffix ? 'em++.bat' : 'em++')).find(file => fs.existsSync(file));
    if (driver) directories.unshift(path.resolve(path.dirname(fs.realpathSync(driver)), '../bin'));
    const bin = directories.find(dir => ['clang++', 'wasm-ld'].every(tool => fs.existsSync(path.join(dir, tool + suffix))));
    if (!bin) throw new Error('The offline page needs clang++ with wasm-ld. Put the Emscripten SDK on PATH or set WASM_CXX.');
    return path.join(bin, 'clang++' + suffix);
}

// Keep the intermediate file out of packages that embed the bytes directly.
export function buildAdd({ run, work }) {
    if (!fs.lstatSync(addSource, { throwIfNoEntry: false })?.isFile()) throw new Error('Missing or unsafe add.cpp');
    const temporary = fs.mkdtempSync(path.join(work, 'wasm-'));
    try {
        run([wasmCompiler(), ...addFlags, addSource, '-o', 'add.wasm'], { in: temporary });
        return fs.readFileSync(path.join(temporary, 'add.wasm'));
    } finally {
        fs.rmSync(temporary, { recursive: true, force: true });
    }
}

export function embedAdd(file, context) {
    const source = fs.readFileSync(file, 'utf8');
    const slot = '/* add.wasm */';
    if (!source.includes(slot)) throw new Error('Missing Wasm slot in ' + file);
    fs.writeFileSync(file, source.replace(slot, buildAdd(context).join(',')));
}
