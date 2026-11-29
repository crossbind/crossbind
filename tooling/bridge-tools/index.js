import { spawnSync } from 'node:child_process';
import fs from 'node:fs';
import { createRequire } from 'node:module';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

// What a Mac makes macOS and iOS bridges with, in place of the web image: its SWIG as WebAssembly, and the flags with
// which Xcode's clang reads headers as the image's em++ does.
const dist = new URL('./dist/', import.meta.url);
const at = (relative) => fileURLToPath(new URL(relative, dist));
const manifest = JSON.parse(fs.readFileSync(at('manifest.json'), 'utf8'));
const createSwig = createRequire(import.meta.url)(at(manifest.swig.js));
const wasmBinary = fs.readFileSync(at(manifest.swig.wasm));
const O_RDONLY = 0;
const O_WRONLY = 1;
const S_IFCHR = 0o20000;
// SWIG is wasm64, which Bun's JavaScriptCore compiles only with this option on, read from Bun's environment as it
// starts. A module of one 64-bit memory validates where wasm64 compiles.
const BUN_MEMORY64 = 'BUN_JSC_useWasmMemory64';
const HAS_MEMORY64 = WebAssembly.validate(new Uint8Array([0x00, 0x61, 0x73, 0x6d, 0x01, 0x00, 0x00, 0x00, 0x05, 0x03, 0x01, 0x04, 0x00]));
const IN_BUN = fileURLToPath(new URL('./swig-in-bun.js', import.meta.url));
// As much as crossbind's run() takes from a command.
const OUTPUT_LIMIT = 512 * 1024 * 1024;

// clang reads CPATH and CPLUS_INCLUDE_PATH despite -nostdinc, so it must run without them.
export const preprocessorArgs = Object.freeze([
    '--target=wasm32-unknown-emscripten',
    '-nostdinc',
    '-undef',
    '-Wno-builtin-macro-redefined',
    '-include',
    at(manifest.predefined),
    ...manifest.includeDirs.flatMap((dir) => ['-isystem', at(dir)]),
]);

// Runs a new SWIG, which sees what the image's swig sees: cwd as its working directory, and of the environment SWIG
// reads only SWIG_LIB. Its output comes back in the result, and this process keeps its exit code. A crash throws, with
// the output so far. It runs in this process, or, for a Bun that started without Memory64, in a Bun of its own.
export function swig(args, { cwd }) {
    if (typeof cwd !== 'string' || !path.isAbsolute(cwd)) throw new Error(`crossbind: SWIG needs an absolute working directory, not ${cwd}.`);
    return HAS_MEMORY64 ? swigHere(args, cwd) : swigInBun(args, cwd);
}

function swigHere(args, cwd) {
    const chunks = [];
    const write = (stream, buffer, offset, length) => {
        chunks.push(new Uint8Array(buffer.buffer, buffer.byteOffset + offset, length).slice());
        return length;
    };
    const print = (text) => chunks.push(Buffer.from(`${text}\n`));
    const output = () => Buffer.concat(chunks).toString('utf8');
    const device = (FS, name, flags, streamOps) => ({
        path: `/dev/${name}`,
        flags,
        position: 0,
        node: new FS.FSNode(null, name, S_IFCHR, 0),
        stream_ops: streamOps,
    });
    // The loader reads its environment from process.env, sets process.exitCode and asks process.binding, which node
    // deprecates, for the fs flags.
    const ownProcess = Object.create(process, {
        env: { value: { SWIG_LIB: at(manifest.swig.lib) } },
        exitCode: { value: undefined, writable: true },
        binding: { value: () => ({ fs: fs.constants }) },
    });
    const instance = createSwig(
        {
            wasmBinary,
            thisProgram: 'swig',
            noFSInit: true,
            print,
            printErr: print,
            preRun: [
                ({ FS }) => {
                    // SWIG looks for each file in its working directory first, through relative paths that FS.cwd resolves.
                    FS.cwd = () => cwd;
                    FS.createStream(device(FS, 'stdin', O_RDONLY, { read: () => 0 }), 0);
                    FS.createStream(device(FS, 'stdout', O_WRONLY, { write }), 1);
                    FS.createStream(device(FS, 'stderr', O_WRONLY, { write }), 2);
                },
            ],
        },
        ownProcess,
    );
    try {
        return { status: instance.callMain([...args]), output: output() };
    } catch (error) {
        // A crash skips SWIG's exit, which closes the files it opened.
        new Set(instance.FS.streams.map((stream) => stream?.nfd).filter((fd) => fd > 2)).forEach((fd) => fs.closeSync(fd));
        throw Object.assign(new Error(`crossbind: SWIG crashed: ${error.message}`, { cause: error }), { output: output() });
    }
}

const parsed = (text) => {
    try {
        return JSON.parse(text);
    } catch {
        return null;
    }
};

// SWIG in a Bun of its own that has Memory64, whose answer swig-in-bun.js writes as JSON: SWIG's result, its crash, or
// another failure.
function swigInBun(args, cwd) {
    if (!process.versions.bun) {
        throw new Error("crossbind: this runtime cannot compile SWIG's WebAssembly, which needs Memory64: run the build with Node.");
    }
    if (process.env[BUN_MEMORY64] === '1') {
        throw new Error(
            `crossbind: Bun ${process.versions.bun} cannot compile SWIG's WebAssembly even with ${BUN_MEMORY64}=1: update Bun, or run the build with Node.`,
        );
    }
    const ran = spawnSync(process.execPath, [IN_BUN, JSON.stringify({ args, cwd })], {
        encoding: 'utf8',
        env: { ...process.env, [BUN_MEMORY64]: '1' },
        maxBuffer: OUTPUT_LIMIT,
    });
    if (ran.error) throw new Error(`crossbind: SWIG did not start in a Bun of its own: ${ran.error.message}`, { cause: ran.error });
    const answer = parsed(ran.stdout);
    if (!answer) throw new Error(`crossbind: SWIG ended without an answer in a Bun of its own (exit code ${ran.status}): ${ran.stderr.trim()}`);
    if (answer.failure !== undefined) throw new Error(answer.failure);
    if (answer.crash !== undefined) throw Object.assign(new Error(`crossbind: SWIG crashed: ${answer.crash}`), { output: answer.output });
    return { status: answer.status, output: answer.output };
}
