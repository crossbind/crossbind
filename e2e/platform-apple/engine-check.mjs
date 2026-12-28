import assert from 'node:assert/strict';
import { execFileSync } from 'node:child_process';
import { join } from 'node:path';
import { test } from 'node:test';
import { engineArchive, quickjsSource } from './quickjs.mjs';
import { outputDir, run, rustObject, verifyMachine } from './probe.mjs';

function deployment(host, sdk) {
    const versions = [host, sdk].map(value => value.split('.').slice(0, 2).join('.'));
    return versions.sort((a, b) => a.localeCompare(b, 'en', { numeric: true }))[0];
}

test('the host deployment target stays at macOS 15 with a newer Xcode SDK', () => {
    assert.equal(deployment('15.7.1', '26.0'), '15.7');
    assert.equal(deployment('15.10', '15.9'), '15.9');
});

test('the Swift host recovers from QuickJS exceptions and reconstructs the engine', () => {
    const work = outputDir();
    const arch = process.arch === 'arm64' ? 'arm64' : 'x86_64';
    const system = execFileSync('/usr/bin/sw_vers', ['-productVersion'], { encoding: 'utf8' }).trim();
    const version = deployment(system, run('--sdk', 'macosx', '--show-sdk-version'));
    const triple = arch + '-apple-macos' + version;
    const rust = rustObject(work, { sdk: 'macosx', os: 'macos', arch, version });
    const probe = join(work, 'probe.o');
    const host = join(work, 'probe');
    const compile = (...args) => execFileSync('xcrun', ['--sdk', 'macosx', ...args], { cwd: import.meta.dirname, stdio: 'inherit' });
    compile('clang++', '-target', triple, '-std=c++20', '-c', 'probe.cpp', '-o', probe);
    const engine = engineArchive(quickjsSource(), 'macosx', triple, probe);
    compile('swiftc', '-target', triple, '-parse-as-library', '-import-objc-header', 'probe.h',
        '-module-cache-path', join(work, 'modules'), 'Engine.swift', 'EngineCheck.swift', engine, rust, '-o', host);
    verifyMachine(host, { arch, platform: 'MACOS', version });
    const output = execFileSync(host, { encoding: 'utf8', timeout: 10000 });
    console.log(output.trim());
    assert.match(output, /Swift C ABI passed for C\+\+ and Rust/);
    assert.equal(output.match(/QuickJS context/g)?.length, 3);
});
