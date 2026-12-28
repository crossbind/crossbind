// node --expose-gc e2e/platform-cocos/run.mjs <cocos-engine-3.8.7> [mac-v8-headers] [boost-headers] [--package probe.zip]
// Engine tarball https://codeload.github.com/cocos/cocos-engine/tar.gz/refs/tags/3.8.7
// SHA-256 09d6e03c6621ea1dd6c58cae4f2d4db6d431ef269f4f2c7ca193e657ac7d3788, MIT.
// V8 headers are from cocos-engine-external v3.8.7-18 (33734585d746b946bad21040f94f7d8d6ed65ea5).
import assert from 'node:assert/strict';
import { execFileSync } from 'node:child_process';
import { once } from 'node:events';
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { parseArgs } from 'node:util';
import { Worker } from 'node:worker_threads';
import { creator, files, install } from './install.mjs';

if (process.platform !== 'darwin') throw new Error('This Creator host check runs on macOS.');
const { values, positionals } = parseArgs({ options: { package: { type: 'string' } }, allowPositionals: true });
if (!positionals[0] || positionals.length > 3) throw new Error('Pass the Cocos Engine 3.8.7 directory and optional V8 and Boost paths.');
if (!globalThis.gc) throw new Error('Start Node with --expose-gc to check buffer ownership after GC.');
const engine = path.resolve(positionals[0]);
const native = path.join(engine, 'native');
const v8 = path.resolve(positionals[1] ?? path.join(native, 'external/mac/include/v8'));
const boost = path.resolve(positionals[2] ?? path.join(native, 'external/sources'));
const node = path.resolve(path.dirname(process.execPath), '../include/node');
const version = JSON.parse(fs.readFileSync(path.join(engine, 'package.json'), 'utf8')).version;
if (version !== creator) throw new Error('Expected Cocos Engine ' + creator + ', found ' + version);
for (const file of [path.join(engine, 'templates/mac/CMakeLists.txt'), path.join(engine, 'templates/cmake/common.cmake'),
    path.join(native, 'cocos/plugins/Plugins.cpp'), path.join(native, 'cocos/bindings/jswrapper/SeApi.h'),
    path.join(v8, 'v8.h'), path.join(v8, 'v8-version.h'),
    path.join(boost, 'boost/container/pmr/polymorphic_allocator.hpp'), path.join(node, 'node.h')]) {
    if (!fs.statSync(file, { throwIfNoEntry: false })?.isFile()) throw new Error('Missing SDK file ' + file);
}
const header = fs.readFileSync(path.join(v8, 'v8-version.h'), 'utf8');
const components = ['MAJOR_VERSION', 'MINOR_VERSION', 'BUILD_NUMBER', 'PATCH_LEVEL'];
const v8Version = components.map(key => header.match(new RegExp('#define V8_' + key + '\\s+(\\d+)'))?.[1]).join('.');
if (v8Version !== '11.6.189.22') throw new Error('Expected V8 11.6.189.22, found ' + v8Version);
function requireTool(tool, arg, major, minor) {
    const info = execFileSync(tool, [arg], { encoding: 'utf8', timeout: 10000 });
    const match = info.match(/^(?:cmake version|rustc) (\d+)\.(\d+)\./);
    if (!match || Number(match[1]) < major || (Number(match[1]) === major && Number(match[2]) < minor)) {
        throw new Error('Expected ' + tool + ' ' + major + '.' + minor + ' or newer');
    }
    return info;
}
requireTool('cmake', '--version', 3, 19);
const rust = requireTool('rustc', '-vV', 1, 85); // producer.rs uses edition 2024
const host = { arm64: 'aarch64', x64: 'x86_64' }[process.arch] + '-apple-darwin';
if (!rust.split('\n').includes('host: ' + host)) throw new Error('Expected a rustc host matching Node ' + host);
const dist = path.join(import.meta.dirname, 'dist');
function buildPackage() {
    const pkg = new URL(import.meta.resolve('crossbind/package.json'));
    const cli = fileURLToPath(new URL(JSON.parse(fs.readFileSync(pkg, 'utf8')).bin.crossbind, pkg));
    execFileSync(process.execPath, [cli, 'build', '-o', 'cocos'], { cwd: import.meta.dirname, stdio: 'inherit', timeout: 20000 });
    return path.join(dist, 'CrossbindProbe-Creator-' + creator + '.zip');
}
const archive = values.package === undefined ? buildPackage() : path.resolve(values.package);
fs.mkdirSync(dist, { recursive: true });
const project = fs.mkdtempSync(path.join(dist, 'project-'));
const mac = path.join(project, 'native/engine/mac');
fs.mkdirSync(mac, { recursive: true });
fs.copyFileSync(path.join(engine, 'templates/mac/CMakeLists.txt'), path.join(mac, 'CMakeLists.txt'));
fs.writeFileSync(path.join(project, 'package.json'), JSON.stringify({ type: 'module', creator: { version } }));
assert.equal(install(project, archive), files.length);
const cmake = (...args) => execFileSync('cmake', args, { timeout: 60000, stdio: 'inherit' });
for (const provider of ['cpp', 'rust']) {
    const build = path.join(project, provider);
    for (let pass = 0; pass < 2; ++pass) {
        assert.equal(install(project, archive), 0);
        cmake('-S', path.join(import.meta.dirname, 'check'), '-B', build, '-DCC_PROJECT_DIR=' + mac,
            '-DCOCOS_X_PATH=' + native, '-DV8_HEADERS=' + v8, '-DBOOST_HEADERS=' + boost, '-DNODE_HEADERS=' + node,
            '-DCROSSBIND_PRODUCER=' + provider);
        cmake('--build', build, '--parallel', '2');
        const generated = fs.readFileSync(path.join(build, 'plugin_registry_autogen.cpp'), 'utf8');
        assert.equal(generated.match(/^\s*cc_load_plugin_crossbind_probe\(\);/gm)?.length, 1);
        const workerData = { host: path.join(build, 'host.node'), script: path.join(project, 'assets/CrossbindProbe.ts') };
        const worker = new Worker(new URL('./check/execute.mjs', import.meta.url), { workerData });
        assert.deepEqual(await once(worker, 'exit'), [0]);
    }
    console.log('PASS', provider, build);
}
