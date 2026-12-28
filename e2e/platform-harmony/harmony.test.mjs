import assert from 'node:assert/strict';
import { spawnSync } from 'node:child_process';
import { readFileSync } from 'node:fs';
import { join } from 'node:path';
import test from 'node:test';

const entry = join(import.meta.dirname, 'entry');
const read = path => readFileSync(join(entry, path), 'utf8');
test('both ArkTS imports resolve to typed native modules on the selected ABI', () => {
    const { externalNativeOptions } = JSON.parse(read('build-profile.json5')).buildOption;
    assert.deepEqual(externalNativeOptions.abiFilters, ['arm64-v8a']);
    const cmake = read(externalNativeOptions.path);
    const consumer = read('src/main/ets/Probe.ets');
    const { dependencies } = JSON.parse(read('oh-package.json5'));
    for (const lang of ['cpp', 'rust']) {
        const name = lang + 'probe';
        const file = 'lib' + name + '.so';
        assert.ok(cmake.includes('add_library(' + name + ' SHARED'));
        assert.ok(consumer.includes("import " + lang + " from '" + file + "'"));
        const dir = dependencies[file].slice('file:'.length);
        const descriptor = JSON.parse(read(join(dir, 'oh-package.json5')));
        assert.equal(descriptor.name, file);
        const types = read(join(dir, descriptor.types));
        assert.match(types, /add: \(left: number, right: number\) => number/);
        assert.match(types, /copy: \(input: ArrayBuffer\) => ArrayBuffer/);
    }
});

test('an absent HarmonyOS SDK cannot fall back to building host modules', () => {
    const result = spawnSync(process.execPath, ['run.mjs', '--ohos'], {
        cwd: import.meta.dirname, env: { ...process.env, OHOS_NDK_HOME: '' }, timeout: 5000, encoding: 'utf8',
    });
    assert.equal(result.status, 1);
    assert.match(result.stderr, /OHOS_NDK_HOME.*openharmony\/native/);
});

test('doctor identifies a missing target std and SDK independently without running CMake', () => {
    const result = spawnSync(process.execPath, ['run.mjs', '--doctor', '--ohos'], {
        cwd: import.meta.dirname, encoding: 'utf8', timeout: 10000,
        env: { ...process.env, OHOS_NDK_HOME: entry, OHOS_RUST_SYSROOT: entry },
    });
    assert.equal(result.status, 1);
    assert.match(result.stderr, /aarch64-unknown-linux-ohos.*OHOS_RUST_SYSROOT/);
    assert.match(result.stderr, /OHOS_NDK_HOME.*ohos\.toolchain\.cmake/);
    assert.doesNotMatch(result.stdout, /Host|Configuring|Building/);
});

test('doctor rejects an invalid host include directory and unexpected build switches', () => {
    for (const [args, message] of [
        [['--doctor'], /NODE_INCLUDE_DIR.*node_api\.h|requires macOS or Linux/],
        [['--doctor', '--phone'], /Usage/],
    ]) {
        const result = spawnSync(process.execPath, ['run.mjs', ...args], {
            cwd: import.meta.dirname, encoding: 'utf8', timeout: 5000, env: { ...process.env, NODE_INCLUDE_DIR: entry },
        });
        assert.equal(result.status, 1);
        assert.match(result.stderr, message);
        assert.equal(result.stdout, '');
    }
});
