import fs from 'node:fs';
import { afterEach, beforeEach, expect, test, vi } from 'vitest';
import { makeRoot, writeFiles } from './libraryTree.js';
import { useConfig } from '../src/config/project.js';
import loadConfig from '../src/config/loadConfig.js';
import { buildOutput } from '../src/build/output.js';
import createLib from '../src/actions/createLib.js';
import run from '../src/actions/run.js';

vi.mock('../src/actions/buildDependencies.js', () => ({ default: vi.fn() }));
vi.mock('../src/actions/buildLib.js', () => ({ default: vi.fn() }));
vi.mock('../src/actions/createLib.js', () => ({ default: vi.fn() }));
vi.mock('../src/actions/imageNotices.js', () => ({ default: vi.fn() }));
vi.mock('../src/actions/run.js', () => ({
    cxxPreprocessorFor: vi.fn(),
    default: vi.fn((_config, program, args) => fs.writeFileSync(args[args.indexOf('-o') + 1], program)),
}));

let root;
let config;
beforeEach(async () => {
    root = makeRoot();
    vi.stubEnv('CROSSBIND_RUNNER', 'docker');
    writeFiles(root, {
        'package.json': { name: 'demo', type: 'module' },
        'shared.cpp': 'int shared() { return 42; }',
        'crossbind.config.mjs': `const output = (compileFlags = []) => ({
            runsOn: ({ machine }) => machine.os === 'emscripten',
            binding: { compileFlags },
            build: () => [],
        });
        export default { platforms: ['wasm'], output: ['one', 'two', 'other'],
            extensions: [{ name: 'outside', contract: 13, root: import.meta.dirname,
                outputs: { one: output(), two: output(), other: output(['-DOTHER']) },
                adapters: [{ output: ['one', 'two', 'other'], sources: ['shared.cpp'] }],
            }],
        };`,
    });
    config = await loadConfig(root, undefined, { platform: 'wasm', isFresh: true });
    useConfig(config);
});
afterEach(() => {
    vi.unstubAllEnvs();
    vi.clearAllMocks();
    fs.rmSync(root, { recursive: true, force: true });
});

async function build(outputs, runtime = 'st') {
    const pending = new Map();
    const objects = new Map();
    for (const output of outputs) {
        const params = { platform: ['wasm'], runtime: [runtime], arch: ['wasm32'], buildType: ['release'], output: [output] };
        expect(await buildOutput(config, pending, params, { objects })).toBe(true);
    }
}

test('bridge cache directories follow the binding, including its compile flags', async () => {
    await build(['one', 'two', 'other']);
    const [one, two, other] = createLib.mock.calls.map(([, , dir]) => dir);
    expect(one).toBeDefined();
    expect(two).toBe(one);
    expect(other).not.toBe(one);
});

test('compile a shared adapter once, then rebuild for a new source or a different target', async () => {
    await build(['one', 'two']);
    expect(run).toHaveBeenCalledTimes(1);
    await build(['one', 'two']);
    expect(run).toHaveBeenCalledTimes(1);
    fs.writeFileSync(root + '/shared.cpp', 'int shared() { return 43; }');
    await build(['two', 'one']);
    expect(run).toHaveBeenCalledTimes(2);
    await build(['one', 'two'], 'mt');
    expect(run).toHaveBeenCalledTimes(3);
    expect(run.mock.calls[2][2]).toContain('-pthread');
});
