// Run the staged embind backend in this guest's Node process. No Docker daemon in the VM.
import assert from 'node:assert/strict';
import { existsSync, readFileSync } from 'node:fs';
import { join } from 'node:path';
import { swig } from '@crossbind/bridge-tools';

const cwd = import.meta.dirname;
const output = join(cwd, 'probe.i.cpp');
assert.equal(existsSync(output), false, 'SWIG needs a clean source directory');
const result = swig(['-c++', '-embind', '-o', output, '-I' + join(cwd, 'project/src/native'), join(cwd, 'probe.i')], { cwd });
assert.equal(result.status, 0, result.output);
assert.deepEqual(JSON.parse(readFileSync(output + '.exports.json')), ['twice']);
const manifest = new URL('./dist/manifest.json', import.meta.resolve('@crossbind/bridge-tools'));
console.log('SWIG revision', JSON.parse(readFileSync(manifest)).swig.rev);
console.log('PASS SWIG embind on', process.platform, process.arch);
