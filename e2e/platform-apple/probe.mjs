// node e2e/platform-apple/probe.mjs [xros xrsimulator ...]
// Probe Xcode's SDKs without an app, a signing identity or a running simulator.
import assert from 'node:assert/strict';
import { statSync } from 'node:fs';
import { join, relative } from 'node:path';
import {
    buildArchive as compile, outputDir as makeDir, run, rustObject as compileRust, selectSDKs,
} from '@crossbind/core-mobile/swiftui/archive';

export { run, selectSDKs };
export { rustTarget, rustToolchain, rustVendor, sdkTarget, verifyMachine } from '@crossbind/core-mobile/swiftui/archive';

export function outputDir(dist = join(import.meta.dirname, 'dist')) {
    return makeDir(dist);
}

export function rustObject(out, machine, rust = join(import.meta.dirname, 'rust')) {
    const object = compileRust(out, machine, rust);
    assert.match(run('nm', '-gU', object), /\bT _crossbind_rust_probe$/m);
    return object;
}

export function buildArchive(out, sdk, arch, deployment, {
    cpp = join(import.meta.dirname, 'probe.cpp'), rust = join(import.meta.dirname, 'rust'),
} = {}) {
    const target = compile(out, sdk, arch, deployment, { cpp, rust, header: join(import.meta.dirname, 'probe.h') });
    const symbols = run('nm', '-gU', target.archive);
    assert.match(symbols, /\bT _crossbind_probe$/m);
    assert.match(symbols, /\bT _crossbind_rust_probe$/m);
    console.log(`${target.triple} ${target.platform} ${relative(process.cwd(), target.archive)} (${statSync(target.archive).size} bytes)`);
    return target;
}

if (import.meta.main) {
    const selected = selectSDKs(process.argv.slice(2));
    const out = outputDir();
    for (const sdk of selected) {
        for (const arch of sdk === 'watchos' ? ['arm64', 'arm64_32'] : ['arm64']) {
            try {
                buildArchive(out, sdk, arch);
            } catch (error) {
                console.error(`${sdk}-${arch}: ${error.message}`);
                process.exitCode = 1;
            }
        }
    }
}
