import fs from 'node:fs';
import { spawnSync } from 'node:child_process';
import { pathToFileURL } from 'node:url';
import upath from 'upath';
import { afterEach, beforeEach, expect, test } from 'vitest';
import { makeRoot, writeFiles } from './libraryTree.js';
import assertPageFolder from '../src/integration/pageFolder.js';
import { runToEnd, startProgram } from '../src/page/session.js';
import { outputsOf } from '../src/config/outputs.js';

const cli = upath.resolve(import.meta.dirname, '../src/cli.js');
const plugin = pathToFileURL(upath.resolve(import.meta.dirname, '../src/integration/page.js')).href;
let root;
const run = (...args) => spawnSync(process.execPath, [cli, ...args], { cwd: root, encoding: 'utf8', timeout: 10000 });

beforeEach(() => {
    root = makeRoot();
    writeFiles(root, {
        'package.json': { name: 'notes', type: 'module', version: '1.0.0' },
        'crossbind.config.js': `import fs from 'node:fs';
const notes = {
    contract: 13, name: 'notes', root: import.meta.dirname,
    commands: {
        open: { platform: true, help: 'open notes',
            args: { file: { help: 'first file' }, more: { help: 'other files', isList: true, isOptional: true } },
            options: { theme: { help: 'theme', default: 'plain' }, quiet: { help: 'quiet', isFlag: true } },
            run({ args, options, words, platform, project }) { console.log(JSON.stringify({ args, options, words, platform, name: project.name })); }
        },
    },
    outputs: { kiosk: {
        runsOn: ({ platform }) => platform === 'wasm', page: true, forms: { wasm: ['kiosk'] },
        assemble({ page, work }) {
            fs.cpSync(page, work + '/kiosk', { recursive: true });
            return { kiosk: { name: 'demo.kiosk', form: 'kiosk' } };
        },
    } },
};
export default { extensions: [notes], outDir: 'release', output: 'kiosk', platforms: ['wasm'], page: [process.execPath, 'make.js'] };
`,
        'make.js': `import fs from 'node:fs';
import page from '${plugin}';
const dir = page.into('dist');
fs.writeFileSync(dir + '/index.html', JSON.stringify([process.env.CROSSBIND_PLATFORM, ...process.argv.slice(2)]));
page.written(dir);
`,
    });
});
afterEach(() => fs.rmSync(root, { recursive: true, force: true }));

test('a command receives named arguments, defaults and the separate tool command line', () => {
    const result = run('notes', 'open', 'one', 'two', 'three', '--quiet', '--', '--mode', 'staging');
    expect(result.status, result.stderr).toBe(0);
    expect(JSON.parse(result.stdout.trim())).toEqual({
        name: 'notes', platform: 'wasm', words: ['--mode', 'staging'], options: { theme: 'plain', quiet: true },
        args: { file: 'one', more: ['two', 'three'] },
    });
    expect(run('notes', 'open').status).toBe(1);
    expect(run('notes', 'open', 'one', '--typo').status).toBe(1);
    expect(run('notes', 'open', 'one', '-p', 'wasm,linux').status).toBe(1);
});

test('an outside output assembles the page once it is ready', () => {
    const result = run('build', '--', '--mode', 'staging');
    expect(result.status, result.stderr).toBe(0);
    expect(fs.readFileSync(upath.join(root, 'release/demo.kiosk/index.html'), 'utf8')).toBe('["wasm","--mode","staging"]');
});

test('a tool cannot report a page before it declares a safe destination', () => {
    writeFiles(root, { 'make.js': `import page from '${plugin}'; page.written('dist');` });
    expect(run('build').stderr).toContain('api.page.into');
});

test('folder checks handle case, nested names and dangling links before a write', () => {
    const check = outDir => assertPageFolder(upath.join(root, 'Dist'), { project: root, outDir: upath.join(root, outDir), tool: 'builder' });
    expect(() => check('dist/..apps')).toThrow(/release/);
    expect(() => check('dist-other')).not.toThrow();
    if (process.platform !== 'win32') {
        fs.symlinkSync('dist/apps', upath.join(root, 'release'));
        expect(() => check('release')).toThrow(/another outDir/);
    }
});

test('the opener gets a single value with the identity of its provider and parent', () => {
    const values = [1, 2];
    const output = { runsOn: () => true, assemble() {} };
    const spec = outputsOf([{ name: 'one', opens: ['one:item'], outputs: { example: output } },
        { name: 'two', root, by: 'parent', gives: { 'one:item': values } }]).get('example')[0];
    expect(spec.given['one:item']).toEqual([{ name: 'two', root, by: 'parent', value: values }]);
    expect(() => outputsOf([{ name: 'one', outputs: { example: { ...output, page: { typo: true } } } }])).toThrow(/page/);
});

test.each([true, false])('the command closes a program even when it fails (%s)', async fail => {
    let program;
    const result = runToEnd(async () => {
        program = startProgram(process.execPath, ['-e', 'setInterval(() => {}, 1000)'], { stdio: 'ignore' });
        if (fail) throw new Error('failed command');
    });
    if (fail) await expect(result).rejects.toThrow('failed command');
    else await result;
    expect(program.child.exitCode ?? program.child.signalCode).not.toBeNull();
});

test.skipIf(process.platform === 'win32')('a signal to the command stops its own child before another one starts', () => {
    const session = pathToFileURL(upath.resolve(import.meta.dirname, '../src/page/session.js')).href;
    const result = spawnSync(process.execPath, ['--input-type=module', '-e', `
        import { runToEnd, startProgram } from '${session}';
        process.exitCode = await runToEnd(async () => {
            const child = startProgram(process.execPath, ['-e', 'setTimeout(() => {}, 4000)'], { stdio: 'ignore' });
            process.kill(process.pid, 'SIGTERM');
            console.log(await child.ended);
            startProgram(process.execPath, ['-e', 'console.log("started")'], { stdio: 'inherit' });
        });
    `], { cwd: root, encoding: 'utf8', timeout: 8000 });
    expect(result.status, result.stderr).toBe(143);
    expect(result.stdout.trim()).toBe('143');
});
