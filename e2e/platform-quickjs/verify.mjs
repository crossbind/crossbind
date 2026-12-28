// Exercise cold, cached and edited inputs in a second project without changing the checked-in example.
import assert from 'node:assert/strict';
import { execFileSync } from 'node:child_process';
import { appendFileSync, copyFileSync, cpSync, mkdirSync, mkdtempDisposableSync, readFileSync, statSync, writeFileSync } from 'node:fs';
import { join, resolve } from 'node:path';
import { security } from '../../extensions/docker/index.js';
import linuxPlatform from '../../extensions/linux/index.js';

const root = import.meta.dirname;
const tmp = join(root, 'tmp');
mkdirSync(tmp, { recursive: true });
using project = mkdtempDisposableSync(join(tmp, 'generated-'));
const cwd = project.path;
const cli = resolve(root, '../../core/crossbind/src/cli.js');
const linux = process.argv.includes('--linux') || process.platform === 'linux';
const target = linux ? 'linux-arm64' : 'darwin-' + process.arch;
const host = join(cwd, 'dist', 'quickjs.' + target);
const flags = linux ? ['-p', 'linux', '-a', 'arm64'] : [];
const env = { ...process.env, CROSSBIND_QUICKJS_CACHE: process.env.CROSSBIND_QUICKJS_CACHE || resolve(root, '../../.chatgpt/validation/quickjs') };
if (linux) env.CROSSBIND_RUNNER = 'docker';
const build = () => execFileSync(process.execPath, [cli, 'build', '-o', 'quickjs', ...flags], {
    // Docker serializes native compilation across projects. Its queue can outlast the build itself.
    cwd, timeout: linux ? 15 * 60 * 1000 : 90000, stdio: 'inherit',
    env,
});
function run(file, copies = 1) {
    const options = { cwd, timeout: 15000, encoding: 'utf8', stdio: 'pipe' };
    if (!linux) return execFileSync(host, Array(copies).fill(file), options);
    return execFileSync('docker', ['run', '--rm', '--pull=never', '--platform', 'linux/arm64', ...security,
        '--network=none', '--read-only', '-v', host + ':/probe:ro', '-v', resolve(cwd, file) + ':/script.mjs:ro',
        linuxPlatform().platform.image, '/probe', ...Array(copies).fill('/script.mjs')], options);
}
writeFileSync(join(cwd, 'crossbind.config.mjs'), "export { default } from '../../crossbind.config.mjs';\n");
cpSync(join(root, 'native'), join(cwd, 'native'), { recursive: true });
const rust = join(cwd, 'functions.rs');
copyFileSync(join(root, 'functions.rs'), rust);
build();
if (linux) {
    const elf = readFileSync(host);
    assert.equal(elf.toString('latin1', 0, 6), '\x7fELF\x02\x01');
    assert.equal(elf.readUInt16LE(18), 183, 'expected AArch64 executable');
}
const script = join(root, 'generated.mjs');
run(script, 2);
writeFileSync(join(cwd, 'print.mjs'), `import { cppTotal, rustTotal } from 'native';
if (globalThis.ran) throw new Error('context reused');
globalThis.ran = true;
print('result', cppTotal(35, rustTotal(3, 4)));`);
assert.equal(run('print.mjs'), 'result 42\n');
assert.equal(run('print.mjs', 2), 'result 42\nresult 42\n');
writeFileSync(join(cwd, 'jobs.mjs'), `import { cppTotal, rustTotal } from 'native';
const late = Promise.reject('caught later');
Promise.resolve().then(() => late.catch(() => print('caught')));
print('start');
await Promise.resolve();
Promise.resolve().then(() => cppTotal(35, rustTotal(3, 4))).then(print);`);
assert.equal(run('jobs.mjs', 2), 'start\ncaught\n42\n'.repeat(2));
writeFileSync(join(cwd, 'unhandled.mjs'), `(async () => { await 0; throw new Error('after await'); })();`);
assert.throws(() => run('unhandled.mjs'), /unhandled rejection: Error: after await/);
writeFileSync(join(cwd, 'shared.mjs'), `const reason = new Error('same reason');
Promise.reject(reason);
Promise.reject(reason).catch(() => {});`);
assert.throws(() => run('shared.mjs'), /unhandled rejection: Error: same reason/);
writeFileSync(join(cwd, 'pending.mjs'), 'await new Promise(() => {});');
assert.throws(() => run('pending.mjs'), /asynchronous modules/);
assert.match(readFileSync(host + '.quickjs.LICENSE', 'utf8'), /Fabrice Bellard/);
const built = statSync(host).mtimeMs;
build();
assert.equal(statSync(host).mtimeMs, built);
writeFileSync(join(cwd, 'new.mjs'), `import { rustBorrow, rustBorrowBytes, RustCounter, rustLiveCounters } from 'native';
const counter = new RustCounter(21);
if (counter.twice() !== 42) throw new Error('changed Rust method not bound');
try {
    counter.failNow();
    throw new Error('expected a panic');
} catch (error) {
    if (error.message !== 'Rust panic') throw error;
}
counter.dispose();
if (rustLiveCounters() !== 0) throw new Error('panic did not release the Rust counter');
if (rustBorrow('héllo') !== 'héllo') throw new Error('changed source not bound');
const input = new Uint8Array([1, 0, 255, 2]);
const output = rustBorrowBytes(input.subarray(1, 3));
input.fill(7);
globalThis.collectGarbage();
if (!(output instanceof Uint8Array) || output.length !== 2 || output[0] !== 0 || output[1] !== 255)
    throw new Error('borrowed bytes were not copied');`);
assert.throws(() => run('new.mjs'), /rustBorrow/);
writeFileSync(rust, readFileSync(rust, 'utf8').replace('impl RustCounter {', `impl RustCounter {
    pub fn twice(&self) -> i32 { self.value * 2 }
    pub fn fail_now(self) -> i32 { panic!("test panic") }`));
appendFileSync(rust, `
pub fn rust_borrow(value: &str) -> &str { value }
pub fn rust_borrow_bytes(value: &[u8]) -> &[u8] { value }

pub struct Log {
    values: std::cell::RefCell<Vec<i32>>,
    scale: Box<dyn Fn(i32) -> i32>,
}
impl Log {
    pub fn new() -> Self { Self { values: std::cell::RefCell::new(Vec::new()), scale: Box::new(|x| 2 * x) } }
    pub fn push(&self, value: i32) -> i32 { self.values.borrow_mut().push(value); (self.scale)(value) }
    pub fn fail(&self) -> i32 { let _borrow = self.values.borrow_mut(); panic!("while borrowed") }
}
`);
build();
run('new.mjs');
writeFileSync(join(cwd, 'log.mjs'), `import { Log } from 'native';
const log = new Log();
try { log.fail(); } catch (error) { print(error.message); }
print(log.push(21));
log.dispose();`);
assert.equal(run('log.mjs'), 'Rust panic\n42\n');
run(script);
const rename = text => text.replaceAll('cppXor', 'cppEdited').replaceAll('CppCounter', 'EditedCounter');
for (const file of ['native/api.hpp', 'native/api.cpp']) {
    const path = join(cwd, file);
    writeFileSync(path, rename(readFileSync(path, 'utf8')));
}
build();
assert.throws(() => run(script), /cppXor|CppCounter/);
writeFileSync(join(cwd, 'edited.mjs'), rename(readFileSync(script, 'utf8')));
run('edited.mjs');
console.log('PASS QuickJS', target, 'generated exports, cached build and edited Rust and C++ inputs');
