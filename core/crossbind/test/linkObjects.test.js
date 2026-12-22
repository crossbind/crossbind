import fs from 'node:fs';
import os from 'node:os';
import upath from 'upath';
import { afterEach, beforeEach, describe, expect, test, vi } from 'vitest';
import { compileObjects, keptStamp } from '../src/build/link.js';

describe('objects a link compiles', () => {
    let root;
    const write = (files) => {
        for (const [name, text] of Object.entries(files)) {
            fs.mkdirSync(upath.dirname(upath.join(root, name)), { recursive: true });
            fs.writeFileSync(upath.join(root, name), text);
        }
    };
    const ARGS = ['em++', '-fwasm-exceptions', '-O3', '-c'];
    const compile = vi.fn((argv) => fs.writeFileSync(argv.at(-1), 'object'));
    // Each call stands for one crossbind invocation, with its own record of what it compiled.
    const build = (file, compiler = 'emcc 6.0.13') => {
        compile.mockClear();
        const args = [...ARGS, file];
        compileObjects([{ object: root + '/objects/a.o', args, digest: 'source', stamp: keptStamp(file, args, compiler) }], new Map(), root + '/objects', compile);
        return compile.mock.calls.length;
    };

    beforeEach(() => {
        root = upath.normalize(fs.realpathSync(fs.mkdtempSync(upath.join(os.tmpdir(), 'crossbind-objects-'))));
    });
    afterEach(() => fs.rmSync(root, { recursive: true, force: true }));

    test("keeps an adapter's object across builds while its folder is as it was", () => {
        write({ 'adapter/adapter.cpp': '#include <emscripten.h>\n#include "detail/part.h"\n', 'adapter/detail/part.h': '#pragma once\n' });

        expect(build(root + '/adapter/adapter.cpp')).toBe(1);
        expect(build(root + '/adapter/adapter.cpp')).toBe(0);
        write({ 'adapter/detail/part.h': '#pragma once\nint changed;\n' });
        expect(build(root + '/adapter/adapter.cpp')).toBe(1);
        fs.rmSync(root + '/objects/a.o');
        expect(build(root + '/adapter/adapter.cpp')).toBe(1);
        // A compiler on this machine can change under the same arguments.
        expect(build(root + '/adapter/adapter.cpp', 'emcc 6.0.14')).toBe(1);
        expect(build(root + '/adapter/adapter.cpp', 'emcc 6.0.14')).toBe(0);
    });

    test('compiles in every build a source that can include a file from elsewhere', () => {
        const leaving = ['#include "../shared.h"', '#include "/opt/shared.h"', '#include "C:\\\\shared\\\\x.h"', '#include "..\\\\shared.h"', '#include SHARED_HEADER',
            '  #  import "../shared.h"', '#embed "../data.bin"'];
        for (const [index, line] of leaving.entries()) {
            write({ [`adapter${index}/adapter.cpp`]: '#include <emscripten.h>\n', [`adapter${index}/inner/part.h`]: line + '\n' });
            expect(keptStamp(`${root}/adapter${index}/adapter.cpp`, [...ARGS, 'adapter.cpp'], 'emcc')).toBeNull();
        }
        write({ 'plain/adapter.cpp': '#include <emscripten.h>\n' });
        for (const flag of ['-I/project/include', '-isystem', '--sysroot=/sdk', '-include', '-F/Frameworks']) {
            expect(keptStamp(root + '/plain/adapter.cpp', ['em++', flag, '-c', 'adapter.cpp'], 'emcc')).toBeNull();
        }
        expect(keptStamp(root + '/plain/adapter.cpp', ARGS, 'emcc')).not.toBeNull();

        write({ 'away/adapter.cpp': '#include "../shared.h"\n', 'shared.h': '' });
        expect(build(root + '/away/adapter.cpp')).toBe(1);
        expect(build(root + '/away/adapter.cpp')).toBe(1);
    });

    test('compiles a source once within a build however many outputs link it', () => {
        write({ 'binding/runtime.cpp': '#include "../include/api.h"\n' });
        const source = { object: root + '/objects/b.o', args: [...ARGS, 'runtime.cpp'], digest: 'source', stamp: null };
        const compiled = new Map();

        compileObjects([source], compiled, root + '/objects', compile);
        compileObjects([source], compiled, root + '/objects', compile);

        expect(compile).toHaveBeenCalledOnce();
    });
});
