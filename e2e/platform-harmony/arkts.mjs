// Run with the OpenHarmony 5.0 API 12 SDK on macOS and Java 17.
// This unsigned test HAP carries one ArkTS module and its native imports. It has no launchable ability.
import assert from 'node:assert/strict';
import { execFileSync } from 'node:child_process';
import fs from 'node:fs';
import { createRequire } from 'node:module';
import { isAbsolute, join, resolve } from 'node:path';

const sdk = process.env.OHOS_SDK_HOME;
if (!sdk || !isAbsolute(sdk)) throw new Error('Set OHOS_SDK_HOME to the SDK directory containing ets and toolchains.');
const ndk = resolve(process.env.OHOS_NDK_HOME || join(sdk, 'native'));
const tools = join(sdk, 'toolchains');
const loader = join(sdk, 'ets/build-tools/ets-loader');
const es2abc = join(loader, 'bin/ark/build-mac/bin/es2abc');
const json = file => JSON.parse(fs.readFileSync(file, 'utf8'));
for (const dir of [join(sdk, 'ets'), tools, ndk]) {
    const metadata = json(join(dir, 'oh-uni-package.json'));
    assert.equal(metadata.apiVersion, '12', dir);
    assert.equal(metadata.version, '5.0.0.71', dir);
}
const root = import.meta.dirname;
execFileSync(process.execPath, ['run.mjs', '--ohos'], {
    cwd: root, timeout: 180000, stdio: 'inherit', env: { ...process.env, OHOS_NDK_HOME: ndk },
});
const dist = join(root, 'dist');
const entry = join(dist, 'entry');
const bundle = 'dev.crossbind.probe';
const modules = ['cppprobe', 'rustprobe'];
const libraries = modules.map(name => 'lib' + name + '.so');
const probe = join(entry, 'src/main/ets/Probe.ets');

// Resolve the SDK's ETS compiler and the declarations in the CLI output, independently of the host Node probe.
const ts = createRequire(import.meta.url)(join(loader, 'node_modules/typescript'));
const paths = {};
const { dependencies } = json(join(entry, 'oh-package.json5'));
for (const lib of libraries) {
    const folder = join(entry, 'src/main/cpp/types', lib.slice(0, -3));
    assert.equal(dependencies[lib], 'file:./src/main/cpp/types/' + lib.slice(0, -3));
    const { name, types } = json(join(folder, 'oh-package.json5'));
    assert.equal(name, lib);
    assert.equal(types, './index.d.ts');
    paths[lib] = [join(folder, types)];
}
const options = {
    strict: true, needDoArkTsLinter: true, isCompatibleVersion: false, allowSyntheticDefaultImports: true,
    baseUrl: entry, paths, target: ts.ScriptTarget.ES2021, module: ts.ModuleKind.ESNext,
    moduleResolution: ts.ModuleResolutionKind.NodeJs,
};
const host = ts.createIncrementalCompilerHost(options);
const builder = ts.createEmitAndSemanticDiagnosticsBuilderProgram([probe], options, host);
const program = builder.getProgram();
const source = program.getSourceFile(probe);
assert.equal(source.scriptKind, ts.ScriptKind.ETS);
for (const [file] of Object.values(paths)) assert.ok(program.getSourceFile(file), file);
const diagnostics = [...ts.getPreEmitDiagnostics(program), ...ts.ArkTSLinter_1_1.runArkTSLinter(builder, source)];
if (diagnostics.length) throw new Error(ts.formatDiagnostics(diagnostics, host));

// An unresolved native import can silently acquire type any. Prove that both parameter types are enforced.
const invalid = ts.createCompilerHost(options);
const read = invalid.readFile;
invalid.readFile = file => file === probe ? read(file).replace(/\.add\(-?\d+,/g, '.add("wrong",') : read(file);
const errors = ts.getPreEmitDiagnostics(ts.createProgram([probe], options, invalid));
assert.deepEqual(errors.map(d => d.code), [2345, 2345]);

using scratch = fs.mkdtempDisposableSync(join(dist, 'arkts-'));
const cwd = scratch.path;
const run = (file, args) => execFileSync(file, args, { cwd, timeout: 60000, encoding: 'utf8' });
const write = (name, text) => fs.writeFileSync(join(cwd, name), text, { flag: 'wx' });
fs.mkdirSync(join(cwd, 'ets'));
const result = program.emit(source, (file, text) => {
    assert.ok(file.endsWith('Probe.js'));
    // Use the API 12 loader's application-native module URLs for this fixture's two static imports.
    for (const name of modules) text = text.replace("'lib" + name + ".so'", "'@app:" + bundle + "/entry/" + name + "'");
    write('Probe.js', text);
});
assert.equal(result.emitSkipped, false);
write('filesInfo.txt', 'Probe.js;' + bundle + '/entry/ets/Probe;esm;entry/src/main/ets/Probe.ets;entry;false\n');
run(es2abc, ['--merge-abc', '--target-api-version=12', '--output', 'ets/modules.abc', '@filesInfo.txt']);
run(join(tools, 'ark_disasm'), ['ets/modules.abc', 'Probe.pa']);
const assembly = fs.readFileSync(join(cwd, 'Probe.pa'), 'utf8');
for (const name of modules) assert.ok(assembly.includes('module_request: @app:' + bundle + '/entry/' + name + ';'));
assert.ok(assembly.includes('export_name: runProbe;'));

const abi = 'libs/arm64-v8a';
fs.mkdirSync(join(cwd, abi), { recursive: true });
for (const lib of libraries) fs.copyFileSync(join(dist, 'arm64-v8a', lib), join(cwd, abi, lib));
const runtime = 'libc++_shared.so';
fs.copyFileSync(join(ndk, 'llvm/lib/aarch64-linux-ohos', runtime), join(cwd, abi, runtime));
write('module.json', JSON.stringify({
    app: {
        bundleName: bundle, bundleType: 'app', versionCode: 1, versionName: '1.0.0', debug: true,
        minAPIVersion: 12, targetAPIVersion: 12, apiReleaseType: 'Release', label: 'Crossbind Probe',
    },
    module: {
        name: 'entry', type: 'entry', deviceTypes: ['phone'], deliveryWithInstall: true, installationFree: false,
        compileMode: 'esmodule', abilities: [], compressNativeLibs: true,
    },
}));
const hap = 'probe-unsigned.hap';
run('java', ['-jar', join(tools, 'lib/app_packing_tool.jar'), '--mode', 'hap', '--json-path', 'module.json',
    '--ets-path', 'ets', '--lib-path', 'libs', '--out-path', hap]);
run('java', ['-jar', join(tools, 'lib/app_unpacking_tool.jar'), '--mode', 'hap', '--hap-path', hap, '--out-path', 'unpacked']);
const binaries = ['ets/modules.abc', ...[...libraries, runtime].map(lib => abi + '/' + lib)];
assert.deepEqual(run('unzip', ['-Z1', hap]).trim().split(/\r?\n/).sort(), ['module.json', ...binaries].sort());
// The SDK serializes the descriptor again, changing JSON property order.
assert.deepEqual(json(join(cwd, 'unpacked/module.json')), json(join(cwd, 'module.json')));
for (const file of binaries) {
    assert.ok(fs.readFileSync(join(cwd, 'unpacked', file)).equals(fs.readFileSync(join(cwd, file))), file);
}
fs.renameSync(join(cwd, hap), join(dist, hap));
console.log('PASS OpenHarmony API 12 ArkTS, both native imports and unsigned HAP round trip', join(dist, hap));
