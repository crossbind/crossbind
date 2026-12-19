import { execFileSync } from 'node:child_process';
import { existsSync, mkdtempSync, readFileSync, rmSync, writeFileSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join, resolve } from 'node:path';

const pkgDir = resolve(import.meta.dirname, '..');
const own = join(pkgDir, 'dist');
const commands = JSON.parse(readFileSync(join(pkgDir, 'package.json'), 'utf8')).bin;

try {
    execFileSync('wasmtime', ['--version'], { stdio: 'ignore' });
} catch {
    console.log('SKIP: wasmtime not installed (brew install wasmtime).');
    process.exit(0);
}
if (!existsSync(join(own, 'bin'))) {
    console.log('SKIP: prebuilt missing - run `pnpm build` first.');
    process.exit(0);
}

const work = mkdtempSync(join(tmpdir(), 'crossbind-bin-e2e-'));
const runWasm = (name, args, { input } = {}) => {
    if (!commands[name + '-wasi']) throw new Error('Not a published command: ' + name);
    const file = join(own, name + '.wasm');
    return execFileSync('wasmtime', [
        'run',
        `--dir=${work}::/work`,
        ...(existsSync(join(own, 'data/proj')) ? [`--dir=${join(own, 'data/proj')}::/proj`, '--env', 'PROJ_DATA=/proj'] : []),
        '--argv0', name, file, ...args,
    ], { encoding: 'utf8', timeout: 120000, input });
};
const tool = (name, args) => runWasm(name, args);
const toolIn = (name, args, input) => runWasm(name, args, { input });
const toolFail = (name, args) => {
    try {
        runWasm(name, args);
        console.error('FAIL: expected non-zero exit for', name, args.join(' '));
        process.exit(1);
    } catch (e) {
        return `${e.stdout || ''}${e.stderr || ''}`;
    }
};
const toolAny = (name, args) => {
    try { return runWasm(name, args); } catch (e) { return `${e.stdout || ''}${e.stderr || ''}`; }
};
const expect = (cond, label, detail) => {
    if (!cond) {
        console.error('FAIL:', label, '\n', String(detail).slice(0, 400));
        process.exit(1);
    }
};
const ppm = (w, h) => {
    const header = Buffer.from(`P6\n${w} ${h}\n255\n`);
    const pixels = Buffer.alloc(w * h * 3);
    for (let i = 0; i < pixels.length; i += 1) pixels[i] = (i * 37) % 256;
    return Buffer.concat([header, pixels]);
};

try {
    writeFileSync(join(work, 'in.ppm'), ppm(32, 32));
    tool('cjpeg', ['-quality', '90', '-outfile', '/work/out.jpg', '/work/in.ppm']);
    tool('jpegtran', ['-rotate', '90', '-outfile', '/work/rot.jpg', '/work/out.jpg']);
    tool('djpeg', ['-ppm', '-outfile', '/work/back.ppm', '/work/rot.jpg']);
    expect(readFileSync(join(work, 'back.ppm')).length > 0, 'djpeg output non-empty', '');
    console.log('jpegturbo-standalone-wasi: PASS (ppm -> jpg -> rotate -> ppm)');
    } finally {
    rmSync(work, { recursive: true, force: true });
}
