import { execFileSync } from 'node:child_process';
import { mkdtempSync, rmSync } from 'node:fs';
import { join } from 'node:path';
import { test } from 'node:test';

test('the app host delivers scenes to their own XR session and cancels it on reload', { skip: process.platform === 'win32' }, t => {
    const directory = mkdtempSync(join(import.meta.dirname, '.bridge-test-'));
    t.after(() => rmSync(directory, { recursive: true, force: true }));
    const executable = join(directory, 'bridge');
    // Use the host's compiler. GCC rejects the friend alias for private Call::State.
    execFileSync('clang++', [
        '-std=c++20', '-pthread', '-I../native', '-I../../app/cpp/include', '-I../../app/third_party/jsi/include',
        '-I../../../core/embind-jsi/cpp/src', '-Ibridge-fixture',
        '-ffunction-sections', '-fdata-sections', process.platform === 'darwin' ? '-Wl,-dead_strip' : '-Wl,--gc-sections',
        'bridge.cpp', '../native/bridge.cpp', '-o', executable,
    ], { cwd: import.meta.dirname });
    execFileSync(executable, [], { cwd: directory, timeout: 10000 });
});
