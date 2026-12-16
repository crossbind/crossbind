import { describe, test, expect, vi, beforeEach, afterEach } from 'vitest';
import fs from 'node:fs';
import os from 'node:os';
import upath from 'upath';

vi.mock('node:child_process', () => ({ execFileSync: vi.fn() }));

const holder = { config: {} };
vi.mock('../src/state/index.js', () => ({
    default: {
        get config() {
            return holder.config;
        },
    },
}));

const LAUNCHER = upath.join(import.meta.dirname, '../src/assets/cmake/compiler-launcher.sh');
const STAGED = 'crossbind-compiler-launcher.sh';
const linux = { platform: 'linux', arch: 'x64', path: 'linux-x64' };
const wasm = { platform: 'wasm', arch: 'wasm32', path: 'wasm-wasm32' };

let work;

beforeEach(() => {
    work = upath.normalize(fs.mkdtempSync(upath.join(os.tmpdir(), 'crossbind-launcher-')));
    holder.config = {
        general: { name: 'sample' },
        paths: { base: work, build: upath.join(work, 'build'), cli: '/cli' },
        system: { RUNNER: 'DOCKER_RUN' },
    };
});

afterEach(() => {
    vi.unstubAllEnvs();
    fs.rmSync(work, { recursive: true, force: true });
});

async function runStep(target, params) {
    vi.resetModules();
    const { execFileSync } = await import('node:child_process');
    execFileSync.mockReset();
    execFileSync.mockReturnValue('');
    const run = (await import('../src/actions/run.js')).default;
    run(null, params, 'Source-Release', target);
    const [program, args] = execFileSync.mock.calls.at(-1);
    return { program, args };
}

const launchersOf = (args) => args.filter((arg) => /^-DCMAKE_\w+_COMPILER_LAUNCHER=/.test(arg));
const stagedIn = (target) => upath.join(work, 'build', 'Source-Release', target.path, STAGED);
const inContainer = (target) => `/tmp/crossbind/live/build/Source-Release/${target.path}/${STAGED}`;

describe('run: the compiler launcher', () => {
    test('a CMake build in a container compiles through the launcher, staged in its build folder', async () => {
        const { args } = await runStep(linux, ['cmake', '/src']);

        const chain = `sh;${inContainer(linux)}`;
        expect(launchersOf(args)).toEqual([`-DCMAKE_C_COMPILER_LAUNCHER=${chain}`, `-DCMAKE_CXX_COMPILER_LAUNCHER=${chain}`]);
        expect(fs.readFileSync(stagedIn(linux), 'utf8')).toBe(fs.readFileSync(LAUNCHER, 'utf8'));
    });

    test('a web build, configured with the Emscripten toolchain, compiles through it too', async () => {
        const { args } = await runStep(wasm, ['cmake', '/src']);

        expect(args).toContain('-DCMAKE_TOOLCHAIN_FILE=/emsdk/upstream/emscripten/cmake/Modules/Platform/Emscripten.cmake');
        expect(launchersOf(args)).toEqual([`-DCMAKE_C_COMPILER_LAUNCHER=sh;${inContainer(wasm)}`, `-DCMAKE_CXX_COMPILER_LAUNCHER=sh;${inContainer(wasm)}`]);
    });

    test.each([
        ['make', ['make', '-j3', 'install']],
        ['cmake --build', ['cmake', '--build', '.']],
    ])('%s compiles by the rules the configure wrote, and is given none', async (_, params) => {
        const { args } = await runStep(linux, params);

        expect(launchersOf(args)).toEqual([]);
    });

    test('with CROSSBIND_SCCACHE the launcher hands each compile to sccache', async () => {
        vi.stubEnv('CROSSBIND_SCCACHE', '1');
        const { args } = await runStep(linux, ['cmake', '/src']);

        const chain = `sh;${inContainer(linux)};sccache`;
        expect(launchersOf(args)).toEqual([`-DCMAKE_C_COMPILER_LAUNCHER=${chain}`, `-DCMAKE_CXX_COMPILER_LAUNCHER=${chain}`]);
    });

    test('a build on the host writes its objects where it compiles them', async () => {
        holder.config.system = { RUNNER: 'LOCAL' };
        const { program, args } = await runStep(linux, ['cmake', '/src']);

        expect(program).not.toBe('docker');
        expect(launchersOf(args)).toEqual([]);
        expect(fs.existsSync(stagedIn(linux))).toBe(false);
    });
});

// The compiler stand-in records the arguments it was given and writes its -o.
const COMPILER = `
const fs = require('node:fs');
const args = process.argv.slice(2);
fs.writeFileSync(process.env.RECORD, JSON.stringify(args));
const at = args.indexOf('-o');
if (at >= 0 && args[at + 1] !== '-') fs.writeFileSync(args[at + 1], 'object');
process.exit(Number(process.env.STATUS ?? 0));
`;

// The launcher runs in the toolchain images' Linux alone.
describe.skipIf(process.platform === 'win32')('compiler-launcher.sh', () => {
    let out;

    async function compile(args, env = {}) {
        const { spawnSync } = await vi.importActual('node:child_process');
        const compiler = upath.join(work, 'compiler.cjs');
        const record = upath.join(work, 'args.json');
        fs.writeFileSync(compiler, COMPILER);
        const { status } = spawnSync('sh', [LAUNCHER, process.execPath, compiler, ...args], {
            cwd: work, env: { ...process.env, RECORD: record, ...env },
        });
        return { status, seen: JSON.parse(fs.readFileSync(record, 'utf8')) };
    }

    beforeEach(() => {
        out = upath.join(work, 'out');
        fs.mkdirSync(out);
    });

    test('the object reaches -o from a folder of its own, the other arguments as given', async () => {
        const { status, seen } = await compile(['-c', 'a.c', '-MF', 'out/x.o.d', '-o', 'out/x.o']);

        const written = seen[seen.indexOf('-o') + 1];
        expect(status).toBe(0);
        expect(seen).toEqual(['-c', 'a.c', '-MF', 'out/x.o.d', '-o', written]);
        expect(upath.basename(written)).toBe('x.o');
        expect(upath.dirname(written)).not.toBe(out);
        expect(fs.existsSync(upath.dirname(written))).toBe(false);
        expect(fs.readFileSync(upath.join(out, 'x.o'), 'utf8')).toBe('object');
        expect(fs.readdirSync(out)).toEqual(['x.o']);
    });

    test('a failed compile ends with its status and leaves no object', async () => {
        const { status } = await compile(['-c', 'a.c', '-o', 'out/x.o'], { STATUS: '3' });

        expect(status).toBe(3);
        expect(fs.readdirSync(out)).toEqual([]);
    });

    test.each([
        ['an output to stdout', ['-E', 'a.c', '-o', '-']],
        ['no output named', ['--version']],
    ])('%s goes to the compiler as given', async (_, args) => {
        const { status, seen } = await compile(args);

        expect(status).toBe(0);
        expect(seen).toEqual(args);
    });
});
