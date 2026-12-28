import { execFile } from 'node:child_process';
import { existsSync, mkdtempSync, rmSync } from 'node:fs';
import path from 'node:path';
import { test } from 'node:test';
import { promisify } from 'node:util';

const run = promisify(execFile);
const root = path.dirname(import.meta.dirname);
// `pnpm run build:editor` leaves Jolt here on a Mac.
const jolt = path.join(root, '.crossbind/conan/packages/joltphysics/dist/prebuilt/darwin-arm64-mt-release');
const flags = [
    '-std=c++20', '-O2', '-DNDEBUG', '-Wall', '-Wextra', `-I${jolt}/include`,
    '-DJPH_OBJECT_STREAM', '-DJPH_USE_CPU_COMPUTE', '-DJPH_OBJECT_LAYER_BITS=16',
];

test('the game rules hold on the physics core', { skip: !existsSync(jolt) && 'run build:editor on a Mac first' }, async (t) => {
    const directory = mkdtempSync(path.join(import.meta.dirname, '.world-test-'));
    t.after(() => rmSync(directory, { recursive: true, force: true }));
    const sources = [...['world', 'frozen', 'crumbs', 'structure'].map(name => `src/native/sim/${name}.cpp`), 'test/world.cpp'];
    const objects = await Promise.all(sources.map(async (source, i) => {
        const object = path.join(directory, `${i}.o`);
        const { stderr } = await run('c++', [...flags, '-c', source, '-o', object], { cwd: root });
        if (stderr) t.diagnostic(stderr);
        return object;
    }));
    const program = path.join(directory, 'world');
    await run('c++', [...objects, `${jolt}/lib/libJolt.a`, '-o', program]);
    for (const args of [[], ['measure']]) {
        const { stdout } = await run(program, [path.join(root, 'assets'), ...args], { timeout: 120000 }).catch((error) => {
            throw new Error(`${error.stdout}\n${error.stderr}`, { cause: error });
        });
        t.diagnostic(stdout);
    }
});
