import assert from 'node:assert/strict';
import { execFileSync, spawnSync } from 'node:child_process';
import fs from 'node:fs';
import { join } from 'node:path';
import test from 'node:test';
import config from './game/crossbind.config.mjs';

const root = import.meta.dirname;
const output = join(root, 'game/dist');
const host = process.platform === 'darwin' && process.arch === 'arm64';

test('Defold emits only macOS arm64 release extensions', () => {
    const { runsOn } = config.extensions[0].outputs.defold;
    const target = { platform: 'macos', arch: 'arm64', buildType: 'release' };
    assert.ok(runsOn(target));
    assert.ok(!runsOn({ ...target, arch: 'x64' }));
    assert.ok(!runsOn({ ...target, platform: 'ios' }));
    assert.ok(!runsOn({ ...target, buildType: 'debug' }));
});

test('a missing JDK stops before invoking Bob or downloading an SDK', { skip: !host }, () => {
    const result = spawnSync(process.execPath, ['run.mjs'], {
        cwd: root, encoding: 'utf8', timeout: 5000, env: { JAVA_HOME: join(root, 'absent-jdk') },
    });
    assert.equal(result.status, 1);
    assert.match(result.stderr, /JAVA_HOME/);
});

// Exercise the actual static libraries without Bob, Extender or the engine. Link the same checks
// separately so one producer cannot supply an export missing from the other one.
test('both staged extensions link against their packaged header and own the copied data', {
    skip: !host || !fs.existsSync(output),
}, t => {
    const cwd = fs.mkdtempSync(join(root, 'link-test-'));
    t.after(() => fs.rmSync(cwd, { recursive: true, force: true }));
    const input = `
#include "probe.h"
int main(void) {
    Buffer slot = {0};
    uint8_t input[] = {0xc3, 0xa7, 0, 42};
    if (probe_add(INT32_MAX, 1) != INT64_C(2147483648)) return 1;
    if (probe_copy(NULL, 1, &slot) != INVALID) return 2;
    if (probe_copy(input, sizeof(input), &slot) != OK) return 3;
    input[0] = 0;
    if (!slot.data || slot.len != sizeof(input) || slot.data[0] != 0xc3 || slot.data[3] != 42) return 4;
    probe_free(&slot);
    return slot.data || slot.len;
}`;
    for (const language of ['cpp', 'rust']) {
        const folder = join(output, language, 'crossbind');
        const manifest = fs.readFileSync(join(folder, 'ext.manifest'), 'utf8');
        const symbol = manifest.match(/^name: "([A-Za-z_]\w*)"\s*$/)?.[1];
        assert.ok(symbol && fs.readFileSync(join(folder, 'src/crossbind.cpp'), 'utf8').includes('DM_DECLARE_EXTENSION(' + symbol + ','));
        const lib = join(folder, 'lib/arm64-osx/libprobe.a');
        const program = join(cwd, language);
        execFileSync('cc', ['-arch', 'arm64', '-I' + join(folder, 'include'), '-x', 'c', '-', '-x', 'none',
            lib, '-Wl,-dead_strip', '-o', program], { cwd, input, timeout: 30000 });
        execFileSync(program, [], { cwd, timeout: 5000 });
    }
});
