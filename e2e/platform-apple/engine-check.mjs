import assert from 'node:assert/strict';
import { execFileSync } from 'node:child_process';
import { join } from 'node:path';
import { test } from 'node:test';
import { engineArchive, quickjsSource } from './quickjs.mjs';
import { outputDir, run, rustObject } from './probe.mjs';

test('the Swift host recovers from QuickJS exceptions and reconstructs the engine', () => {
    const work = outputDir();
    const arch = process.arch === 'arm64' ? 'arm64' : 'x86_64';
    const version = run('--sdk', 'macosx', '--show-sdk-version');
    const triple = arch + '-apple-macos' + version;
    const rust = rustObject(work, { sdk: 'macosx', os: 'macos', arch, version });
    const probe = join(work, 'probe.o');
    const host = join(work, 'probe');
    const compile = (...args) => execFileSync('xcrun', ['--sdk', 'macosx', ...args], { cwd: import.meta.dirname, stdio: 'inherit' });
    compile('clang++', '-target', triple, '-std=c++20', '-c', 'probe.cpp', '-o', probe);
    const engine = engineArchive(quickjsSource(), 'macosx', triple, probe);
    compile('swiftc', '-target', triple, '-parse-as-library', '-import-objc-header', 'probe.h',
        '-module-cache-path', join(work, 'modules'), 'Engine.swift', 'EngineCheck.swift', engine, rust, '-o', host);
    const output = execFileSync(host, { encoding: 'utf8', timeout: 10000 });
    console.log(output.trim());
    assert.match(output, /Swift C ABI passed for C\+\+ and Rust/);
    assert.equal(output.match(/QuickJS context/g)?.length, 3);
});
