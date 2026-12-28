// Build a separate consumer that opts into just the files its application uses.
import { execFileSync } from 'node:child_process';
import { mkdirSync, mkdtempDisposableSync, rmSync, writeFileSync } from 'node:fs';
import { join, resolve } from 'node:path';

const root = import.meta.dirname;
const tmp = join(root, 'tmp');
mkdirSync(tmp, { recursive: true });
using project = mkdtempDisposableSync(join(tmp, 'inputs-'));
const cwd = project.path;
const cli = resolve(root, '../../core/crossbind/src/cli.js');
const env = { ...process.env, CROSSBIND_QUICKJS_CACHE: process.env.CROSSBIND_QUICKJS_CACHE || resolve(root, '../../.chatgpt/validation/quickjs') };
const write = (file, text) => writeFileSync(join(cwd, file), text);
const header = 'include/calculation.h';
const rust = 'rust/numbers.rs';

function verify(options, exports, check) {
    write('crossbind.config.mjs', `import quickjs from '@crossbind/extension-quickjs';
export default {
    name: 'quickjs-inputs', platforms: ['macos'], arch: process.arch, output: 'quickjs',
    ${options.header ? "nativeDir: ['include', 'src']," : ''}
    extensions: [quickjs(${JSON.stringify(options)})],
};`);
    write('consumer.mjs', `import * as native from 'native';
if (Object.keys(native).sort().join(',') !== ${JSON.stringify(exports)} || !(${check}))
    throw new Error('Unexpected QuickJS exports: ' + Object.keys(native).join(','));`);
    execFileSync(process.execPath, [cli, 'build', '-o', 'quickjs'], { cwd, env, timeout: 90000, stdio: 'inherit' });
    execFileSync(join(cwd, 'dist', 'quickjs.darwin-' + process.arch), ['consumer.mjs'], { cwd, timeout: 15000, stdio: 'inherit' });
}

for (const dir of ['include', 'src', 'rust']) mkdirSync(join(cwd, dir));
const delta = n => `namespace quickjs_api { inline int adjustment() { return ${n}; } }\n`;
write('include/delta.h', delta(7));
write(header, '#include "delta.h"\nnamespace quickjs_api { int offset(int value); }\n');
write('src/calculation.cpp', '#include "../include/calculation.h"\nint quickjs_api::offset(int value) { return value + 7; }\n');
verify({ header }, 'adjustment,offset', 'native.offset(35) === 42 && native.adjustment() === 7');
write('include/delta.h', delta(8));
verify({ header }, 'adjustment,offset', 'native.adjustment() === 8');
write(rust, 'pub fn double_it(value: i32) -> i32 { value * 2 }\n');
verify({ header, rust }, 'adjustment,doubleIt,offset', 'native.doubleIt(native.offset(14)) === 42');
rmSync(join(cwd, header));
rmSync(join(cwd, 'include/delta.h'));
rmSync(join(cwd, 'src/calculation.cpp'));
verify({ rust }, 'doubleIt', 'native.doubleIt(21) === 42');
console.log('PASS QuickJS C++ only, mixed and Rust only with custom project paths');
