import fs from 'node:fs';
import { expect, test, vi } from 'vitest';
import { compileObjects, keptStamp } from '../src/build/link.js';
import { compilerKey } from '../src/config/platforms.js';
import { makeRoot, writeFiles } from './libraryTree.js';

const target = { platform: 'board', arch: 'device', runtime: 'st', buildType: 'release' };

// A project can select another SDK or CPU for the same archive path without changing its compiler commands.
function key(facts = {}, selection = {}, version = 'clang 1') {
    const machine = { os: 'embedded', cpu: 'aarch64', sdk: 'board1', features: ['simd'], ...facts };
    const platform = {
        host: 'macos', machines: { device: machine, simulator: machine },
        toolchain: () => ({ buildEnv: { CC: 'clang', CXX: 'clang++' } }),
    };
    const config = { extensions: [{ name: 'board', platform }] };
    return compilerKey(config, { ...target, ...selection }, () => version);
}

test('a retained adapter object is recompiled when the selected machine changes', () => {
    const root = makeRoot();
    try {
        writeFiles(root, { 'adapter/a.cpp': 'int value() { return 1; }' });
        const file = root + '/adapter/a.cpp';
        const args = ['clang++', '-c', file];
        const compile = vi.fn(argv => fs.writeFileSync(argv.at(-1), 'object'));
        const build = facts => {
            const stamp = keptStamp(file, args, key(facts));
            compileObjects([{ object: root + '/a.o', args, digest: 'source', stamp }], new Map(), root, compile);
        };
        build();
        build();
        expect(compile).toHaveBeenCalledOnce();
        build({ sdk: 'board2' });
        expect(compile).toHaveBeenCalledTimes(2);
        build({ sdk: 'board2', cpu: 'armv7' });
        expect(compile).toHaveBeenCalledTimes(3);
        build({ sdk: 'board2', cpu: 'armv7', features: [] });
        expect(compile).toHaveBeenCalledTimes(4);
    } finally {
        fs.rmSync(root, { recursive: true, force: true });
    }
});

test('an in-memory hit also requires the same retained object stamp', () => {
    const root = makeRoot();
    try {
        const compiled = new Map();
        const compile = vi.fn(argv => fs.writeFileSync(argv.at(-1), 'object'));
        const source = { object: root + '/a.o', digest: 'source', args: ['clang++', '-c', 'a.cpp'] };
        for (const stamp of ['first', 'first', 'second']) {
            compileObjects([{ ...source, stamp }], compiled, root, compile);
        }
        expect(compile).toHaveBeenCalledTimes(2);
    } finally {
        fs.rmSync(root, { recursive: true, force: true });
    }
});

test('compiler identity separates machines and build profiles but can be shared by outputs', () => {
    const first = key();
    expect(key({}, { arch: 'simulator' })).not.toBe(first);
    expect(key({}, { runtime: 'mt' })).not.toBe(first);
    expect(key({}, { buildType: 'debug' })).not.toBe(first);
    expect(key({}, {}, 'clang 2')).not.toBe(first);
    expect(key({}, { output: 'app' })).toBe(first);
});
