// Optional cross-build check. Pass a directory containing the extracted x64
// and ARM64 Windows releases of Bun and Deno. No Windows binary runs here.
import assert from 'node:assert/strict';
import { execFileSync } from 'node:child_process';
import { globSync, readFileSync } from 'node:fs';
import { basename, join } from 'node:path';
import { name } from '../addon.mjs';

const root = process.argv[2];
if (!root) throw new Error('Pass the directory containing the Windows bun.exe and deno.exe files.');
const table = new URL('../../../core/embind-napi/third_party/node-api-jsi/src/ApiLoaders/NodeApi.inc', import.meta.url);
const functions = [...readFileSync(table, 'utf8').matchAll(/^NODE_API_FUNC\((\w+)\)/gm)].map(match => match[1]);
assert.ok(functions.length);

function inspect(file, symbols) {
    const dump = execFileSync('llvm-readobj', ['--coff-exports', file], { encoding: 'utf8' });
    const format = dump.match(/^Format: (\S+)/m)?.[1];
    const exports = new Set([...dump.matchAll(/^\s+Name: (\w+)/gm)].map(match => match[1]));
    assert.deepEqual(symbols.filter(symbol => !exports.has(symbol)), [], 'Missing exports in ' + file);
    return format;
}

const arches = new Map();
for (const [arch, format] of [['arm64', 'COFF-ARM64'], ['x64', 'COFF-x86-64']]) {
    const file = join(import.meta.dirname, '../dist', `${name}.win32-${arch}.node`);
    assert.equal(inspect(file, ['napi_register_module_v1', 'node_api_module_get_api_version_v1']), format);
    arches.set(format, arch);
}
for (const runtime of ['bun.exe', 'deno.exe']) {
    const checked = new Set();
    for (const file of globSync('**/' + runtime, { cwd: root })) {
        const arch = arches.get(inspect(join(root, file), functions));
        assert.ok(arch, 'Unexpected architecture in ' + file);
        checked.add(arch);
        console.log(`ok: ${basename(file)} ${arch} exports ${functions.length} Node-API functions`);
    }
    assert.deepEqual(checked, new Set(arches.values()), runtime);
}
