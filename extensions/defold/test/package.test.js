import assert from 'node:assert/strict';
import { execFileSync } from 'node:child_process';
import fs from 'node:fs';
import { join } from 'node:path';
import test from 'node:test';
import defold from '@crossbind/extension-defold';

const apple = process.platform === 'darwin' && process.arch === 'arm64';

function project(t) {
    const root = fs.mkdtempSync(join(import.meta.dirname, 'game-'));
    t.after(() => fs.rmSync(root, { recursive: true, force: true }));
    fs.mkdirSync(join(root, 'bridge'));
    fs.writeFileSync(join(root, 'ext.manifest'), "name: 'Score' # native module\n");
    fs.writeFileSync(join(root, 'bridge/stats.cpp'), 'DM_DECLARE_EXTENSION(Score, Register, 0);');
    fs.writeFileSync(join(root, 'bridge/stats.h'), '#define SCORE 42\n');
    fs.writeFileSync(join(root, 'stats.cc'), '#include "stats.h"\nextern "C" int score() { return SCORE; }\n');
    fs.writeFileSync(join(root, 'stats.rs'), '#[unsafe(no_mangle)] pub extern "C" fn score() -> i32 { 42 }\n');
    const work = join(root, 'work');
    fs.mkdirSync(work);
    const options = { root, name: 'stats', sources: ['bridge/stats.cpp'], headers: ['bridge/stats.h'] };
    return { options, work };
}

test('the Defold descriptor needs no host tools or native addons', () => {
    const script = "import defold from '@crossbind/extension-defold'; if (!defold().outputs.defold) process.exit(1);";
    execFileSync(process.execPath, ['--no-addons', '--input-type=module', '-e', script], {
        cwd: import.meta.dirname, env: { ...process.env, PATH: '' },
    });
    const extension = defold();
    assert.equal(extension.contract, 13);
    assert.equal(extension.name, 'defold');
    assert.equal(extension.outputs.defold.native, false);
    assert.deepEqual(extension.doctor({ config: { output: 'app' } }), []);
    assert.match(extension.doctor({ config: { output: 'defold' } })[0].fail, /settings/);
});

test('invalid producers, output names and colliding bridge files fail before compilation', t => {
    const { options } = project(t);
    assert.throws(() => defold(options), /cpp or rust/);
    const cpp = { ...options, cpp: 'stats.cc' };
    for (const key of ['name', 'library']) assert.throws(() => defold({ ...cpp, [key]: '../game' }), /Invalid Defold/);
    assert.throws(() => defold({ ...cpp, rust: 'wrong.c' }), /Rust producer/);
    assert.throws(() => defold({ ...cpp, sources: [] }), /at least one/);
    assert.throws(() => defold({ ...cpp, sources: ['a/lib.cpp', 'b/Lib.cpp'] }), /Duplicate/);
    assert.throws(() => defold({ ...cpp, headers: ['a/foo.h', 'b/FOO.h'] }), /Duplicate/);
    assert.throws(() => defold({ ...cpp, manifest: '../ext.manifest' }).outputs.defold.inputs(), /Invalid page path/);
    fs.symlinkSync('bridge', join(options.root, 'link'), 'dir');
    assert.throws(() => defold({ ...cpp, sources: ['link/stats.cpp'] }).outputs.defold.inputs(), /unsafe/);
});

test('the bridge must declare the symbol named in the manifest', t => {
    const { options, work } = project(t);
    const extension = defold({ ...options, cpp: 'stats.cc' });
    fs.writeFileSync(join(options.root, 'ext.manifest'), 'name: Other\n');
    assert.throws(() => extension.outputs.defold.build({ work }), /DM_DECLARE_EXTENSION for Other/);
    fs.writeFileSync(join(options.root, 'ext.manifest'), 'name: Score\nname: Other\n');
    assert.match(extension.doctor({ config: {} })[0].fail, /single Defold extension name/);
});

test('clean Defold archives are reproducible across staging paths and object dates', { skip: !apple }, t => {
    const { options, work } = project(t);
    // A GNU ar ahead of the Apple tools on PATH cannot reliably archive Mach-O objects.
    fs.writeFileSync(join(work, 'ar'), '#!/bin/sh\nexit 1\n', { mode: 0o755 });
    fs.appendFileSync(join(options.root, 'bridge/stats.h'), 'extern "C" const char* header() { return __FILE__; }\n');
    fs.appendFileSync(join(options.root, 'stats.cc'), 'extern "C" const char* source() { return __FILE__; }\n');
    fs.appendFileSync(join(options.root, 'stats.rs'), '#[unsafe(no_mangle)] pub extern "C" fn source() -> *const u8 { file!().as_ptr() }\n');
    const output = defold({ ...options, cpp: 'stats.cc', rust: 'stats.rs' }).outputs.defold;
    const build = date => {
        const cwd = fs.mkdtempSync(join(work, 'clean-'));
        output.build({
            work: cwd, machine: { version: '11.0' },
            run([program, ...args], { env } = {}) {
                // Force distinct member timestamps even when both builds finish within one second.
                if (args.includes('rcs')) fs.utimesSync(args.at(-1), date, date);
                const path = work + ':' + process.env.PATH;
                execFileSync(program, args, { cwd, env: { ...process.env, PATH: path, ...env }, timeout: 30000 });
            },
        });
        return ['cpp', 'rust'].map(language => {
            const data = fs.readFileSync(join(cwd, language, 'stats/lib/arm64-osx/libstats.a'));
            assert.ok(!data.includes(cwd), language + ' embedded the staging path');
            return data;
        });
    };
    const first = build(1700000000);
    const second = build(1750000000);
    assert.ok(first[0].equals(second[0]));
    assert.ok(first[1].equals(second[1]));
});

test('changing the compiler search path invalidates the Defold cache', { skip: !apple }, t => {
    const { options, work } = project(t);
    const output = defold({ ...options, cpp: 'stats.cc' }).outputs.defold;
    const context = { work, machine: { version: '11.0' }, run: () => 'constant version' };
    const stamp = () => fs.readFileSync(output.inputs(context)[0], 'utf8');
    const before = stamp();
    const previous = process.env.CPATH;
    t.after(() => {
        if (previous === undefined) delete process.env.CPATH;
        else process.env.CPATH = previous;
    });
    process.env.CPATH = options.root;
    assert.notEqual(stamp(), before);
});

test('a single producer uses its own compiler and stages only the public extension files', { skip: !apple }, t => {
    const { options, work } = project(t);
    for (const [language, producer] of [['cpp', 'stats.cc'], ['rust', 'stats.rs']]) {
        const extension = defold({ ...options, [language]: producer });
        assert.deepEqual(extension.options, JSON.parse(JSON.stringify(extension.options)));
        assert.ok(extension.doctor({ config: { output: 'defold' } })[0].ok);
        const output = extension.outputs.defold;
        const context = {
            work, machine: { version: '11.0' },
            run([program, ...args], { env } = {}) {
                assert.notEqual(program, language === 'cpp' ? 'rustc' : 'c++');
                return execFileSync(program, args, { cwd: work, env: { ...process.env, ...env }, encoding: 'utf8', timeout: 30000 });
            },
        };
        const inputs = output.inputs(context);
        assert.ok(inputs.includes(join(options.root, producer)));
        assert.ok(inputs.includes(join(options.root, 'bridge/stats.h')));
        const folder = language + '/stats';
        const made = output.build(context);
        assert.deepEqual(made[folder], { form: 'defold-extension' });
        for (const entry of ['ext.manifest', 'include', 'lib', 'src']) {
            assert.equal(made[folder + '/' + entry], folder + '/' + entry);
        }
        assert.deepEqual(fs.readdirSync(join(work, folder), { recursive: true }).sort(), [
            'ext.manifest', 'include', 'include/stats.h', 'lib', 'lib/arm64-osx', 'lib/arm64-osx/libstats.a', 'src', 'src/stats.cpp',
        ]);
    }
});
