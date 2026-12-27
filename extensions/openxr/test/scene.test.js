import { execFileSync } from 'node:child_process';
import { mkdtempSync, rmSync } from 'node:fs';
import { join } from 'node:path';
import { test } from 'node:test';

test('OpenXR scene geometry, camera projections and controller selection', t => {
    const compiler = process.env.CXX || 'c++';
    try {
        execFileSync(compiler, ['--version']);
    } catch (error) {
        if (error.code === 'ENOENT' && !process.env.CXX) return t.skip('requires a C++20 compiler');
        throw error;
    }
    const cwd = import.meta.dirname;
    const work = mkdtempSync(join(cwd, '.scene-test-'));
    t.after(() => rmSync(work, { recursive: true, force: true }));
    const executable = join(work, process.platform === 'win32' ? 'scene.exe' : 'scene');
    execFileSync(compiler, ['-std=c++20', 'scene.cpp', '../native/scene.cpp', '-o', executable], { cwd });
    execFileSync(executable, [], { cwd: work });
});
