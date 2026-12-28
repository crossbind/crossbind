import assert from 'node:assert/strict';
import { execFileSync, spawnSync } from 'node:child_process';
import { copyFileSync, existsSync, mkdirSync, mkdtempDisposableSync, readFileSync, readdirSync } from 'node:fs';
import { dirname, join } from 'node:path';
import test from 'node:test';

// A clean copy has neither the old hand-written CMake project nor any prebuilt .node files.
test('the CLI stages a self-contained module and both ArkTS imports run in two fresh Node processes', () => {
    using work = mkdtempDisposableSync(join(import.meta.dirname, 'harmony test-'));
    const cwd = join(work.path, 'platform-harmony');
    const sources = ['platform-harmony/bridge.cpp', 'platform-abi/host/probe.h', 'platform-abi/producer.cpp', 'platform-abi/producer.rs'];
    const project = ['crossbind.config.mjs', 'run.mjs', 'host.mjs', 'probe.d.ts', 'Probe.ets'];
    for (const file of [...sources, ...project.map(file => 'platform-harmony/' + file)]) {
        const target = join(work.path, file);
        mkdirSync(dirname(target), { recursive: true });
        copyFileSync(join(import.meta.dirname, '..', file), target);
    }
    const run = (...args) => execFileSync(process.execPath, ['run.mjs', ...args], {
        cwd, encoding: 'utf8', timeout: 120000,
        env: { ...process.env, OHOS_NDK_HOME: cwd, OHOS_RUST_SYSROOT: cwd },
    });
    const checks = run('--doctor');
    assert.match(checks, /Host Node-API 7/);
    assert.match(checks, /Host Rust/);
    assert.ok(!existsSync(join(cwd, 'dist')));
    const log = run();
    assert.equal(log.match(/^PASS host Node-API C\+\+ and Rust on /gm)?.length, 2);
    assert.deepEqual(readdirSync(join(cwd, 'dist')).sort(), ['entry', 'host']);
    assert.deepEqual(readdirSync(join(cwd, 'dist/host')).sort(), ['cppprobe.node', 'rustprobe.node']);
    const read = path => readFileSync(join(cwd, 'dist/entry', path), 'utf8');
    const { externalNativeOptions } = JSON.parse(read('build-profile.json5')).buildOption;
    assert.deepEqual(externalNativeOptions.abiFilters, ['arm64-v8a']);
    const cmake = read(externalNativeOptions.path);
    assert.ok(!cmake.includes(work.path));
    for (const file of sources) {
        assert.equal(read('src/main/cpp/sources/' + file), readFileSync(join(work.path, file), 'utf8'));
    }
    const consumer = read('src/main/ets/Probe.ets');
    assert.equal(consumer, readFileSync(join(cwd, 'Probe.ets'), 'utf8'));
    const { dependencies } = JSON.parse(read('oh-package.json5'));
    for (const lang of ['cpp', 'rust']) {
        const name = lang + 'probe';
        const file = 'lib' + name + '.so';
        assert.ok(consumer.includes("import " + lang + " from '" + file + "'"));
        const dir = dependencies[file].slice('file:'.length);
        const descriptor = JSON.parse(read(join(dir, 'oh-package.json5')));
        assert.equal(descriptor.name, file);
        const types = read(join(dir, descriptor.types));
        assert.equal(types, readFileSync(join(cwd, 'probe.d.ts'), 'utf8'));
        assert.match(types, /add: \(left: number, right: number\) => number/);
        assert.match(types, /copy: \(input: ArrayBuffer\) => ArrayBuffer/);
    }
});

const invalid = join(import.meta.dirname, 'absent-sdk');

test('an absent HarmonyOS SDK cannot fall back to building host modules', () => {
    const result = spawnSync(process.execPath, ['run.mjs', '--ohos'], {
        cwd: import.meta.dirname, env: { ...process.env, OHOS_NDK_HOME: '', CROSSBIND_OHOS_NDK_HOME: '' },
        timeout: 10000, encoding: 'utf8',
    });
    assert.equal(result.status, 1);
    assert.match(result.stderr, /OHOS_NDK_HOME.*openharmony\/native/);
});

test('doctor identifies a missing target std and SDK independently without running CMake', () => {
    const result = spawnSync(process.execPath, ['run.mjs', '--doctor', '--ohos'], {
        cwd: import.meta.dirname, encoding: 'utf8', timeout: 10000,
        env: {
            ...process.env, OHOS_NDK_HOME: invalid, OHOS_RUST_SYSROOT: invalid,
            CROSSBIND_OHOS_NDK_HOME: invalid, CROSSBIND_OHOS_RUST_SYSROOT: invalid,
        },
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
            cwd: import.meta.dirname, encoding: 'utf8', timeout: 10000,
            env: { ...process.env, NODE_INCLUDE_DIR: invalid, CROSSBIND_NODE_INCLUDE_DIR: invalid },
        });
        assert.equal(result.status, 1);
        assert.match(result.stderr, message);
        assert.equal(result.stdout, '');
    }
});
