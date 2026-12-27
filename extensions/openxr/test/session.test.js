import { execFileSync } from 'node:child_process';
import { mkdtempSync, rmSync } from 'node:fs';
import { join } from 'node:path';
import { test } from 'node:test';

test('native OpenXR sessions pair stereo images, select once and release resources', { skip: process.platform === 'win32' }, (t) => {
    const directory = mkdtempSync(join(import.meta.dirname, '.session-test-'));
    t.after(() => rmSync(directory, { recursive: true, force: true }));
    const executable = join(directory, 'session');
    execFileSync(process.env.CXX || 'c++', [
        '-std=c++20', '-DXR_USE_GRAPHICS_API_OPENGL', '-I../native', 'session.cpp', '../native/session.cpp', '-o', executable,
    ], { cwd: import.meta.dirname });
    execFileSync(executable, [], { cwd: directory, timeout: 10000 });
});
