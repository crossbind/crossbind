import { spawnSync } from 'node:child_process';
import fs from 'node:fs';
import os from 'node:os';
import upath from 'upath';
import { afterEach, beforeEach, expect, test } from 'vitest';
import { openPackage, savePackage, withPackageCopy } from '../src/publish/staged.js';
import appStore from '../../../extensions/app-store/index.js';

let cwd;
beforeEach(() => {
    cwd = upath.normalize(fs.mkdtempSync(upath.join(os.tmpdir(), 'crossbind-package-')));
    fs.writeFileSync(upath.join(cwd, 'package.json'), JSON.stringify({ name: 'demo', version: '1.2.3', type: 'module' }));
    fs.writeFileSync(upath.join(cwd, 'crossbind.config.mjs'), `
import fs from 'node:fs';
const root = import.meta.dirname;
const output = {
    forms: { android: ['aab', 'symbols'] }, runsOn: () => true,
    product: { facts: () => ({ id: 'dev.example.demo', version: '1.2.3' }) },
    assemble({ work, number, buildType }) {
        fs.mkdirSync(work, { recursive: true });
        fs.writeFileSync(root + '/built', String(number), { flag: 'wx' });
        fs.writeFileSync(work + '/bundle.aab', buildType + '-' + number);
        fs.writeFileSync(work + '/symbols.zip', 'symbols');
        return { 'bundle.aab': { form: 'aab' }, 'symbols.zip': { form: 'symbols' } };
    },
};
const publisher = {
    takes: { android: { form: 'aab', numbered: { aab: { name: 'saved.aab' }, symbols: { name: 'symbols.zip' } }, beside: ['symbols'] } },
    check({ packageNumber, command }) {
        if (command === 'upload' && packageNumber !== 42) throw new Error('unexpected store check');
        return { number: 55 };
    },
    upload({ files, number }) {
        process.stdout.write(['upload', number, ...files.map(({ file }) => fs.readFileSync(file, 'utf8'))].join(' ') + '\\n');
        return { published: { build: number } };
    },
    release({ expectedBuild }) { process.stdout.write('release ' + expectedBuild + '\\n'); },
    state({ statusBuild }) { return statusBuild === 42 ? ['approved'] : []; },
    guide() { throw new Error('unexpected guide'); },
    send() { throw new Error('unexpected send'); },
};
export default {
    name: 'demo', output: 'shell', platforms: ['android'],
    extensions: [{ name: 'shell', contract: 13, root, outputs: { shell: output } }, { name: 'market', root, contract: 13, publisher }],
};
`);
});
afterEach(() => fs.rmSync(cwd, { recursive: true, force: true }));

function cli(args, number = '') {
    return spawnSync(process.execPath, [upath.resolve(import.meta.dirname, '../src/cli.js'), ...args.split(' ')], {
        cwd, encoding: 'utf8', env: { ...process.env, HOME: cwd, USERPROFILE: cwd, CROSSBIND_BUILD_NUMBER: number, CROSSBIND_PLATFORM: '', NO_COLOR: '1' },
    });
}

const stage = 'build -p android --stage-package saved';
const upload = 'upload market -p android --from-package saved';
test('the CLI builds once without store access and uploads those bytes with their original number', () => {
    const built = cli(stage, '42');
    expect(built.status, built.stderr).toBe(0);
    expect(fs.readFileSync(upath.join(cwd, 'built'), 'utf8')).toBe('42');
    const sent = cli(upload);
    expect(sent.status, sent.stderr).toBe(0);
    expect(sent.stdout).toContain('upload 42 release-42 symbols');
    expect(sent.stdout).toContain('crossbind staged upload {"build":42}');
    expect(cli(upload, '43').stderr).toContain('mismatch: number');
    fs.appendFileSync(upath.join(cwd, 'saved/saved.aab'), 'modified');
    expect(cli(upload).stderr).toContain('staged package changed');
});

// Each independent CLI invocation gets a fresh project and its own deadline.
// Seven sequential Node startups alone can exhaust a test's 5 s on Windows.
test.each([
    [stage + ' -b debug', '42'],
    ['build --stage-package saved', '42', 'one store and one platform'],
    [stage + ' -p ios', '42', 'one store and one platform'],
    [stage, '-1'],
    [stage, '', 'CROSSBIND_BUILD_NUMBER'],
])('rejects %s with build number "%s" before building', (args, number, message) => {
    const result = cli(args, number);
    expect(result.status).not.toBe(0);
    if (message) expect(result.stderr).toContain(message);
    expect(fs.existsSync(upath.join(cwd, 'built'))).toBe(false);
});

test('an upload refuses extra files, missing symbols and a package for another store', () => {
    expect(cli(stage, '42').status).toBe(0);
    const folder = upath.join(cwd, 'saved');
    fs.renameSync(upath.join(folder, 'symbols.zip'), upath.join(folder, 'other.zip'));
    expect(cli(upload).stderr).toContain('unexpected staged package contents');
    const manifest = upath.join(folder, 'package.json');
    fs.writeFileSync(manifest, JSON.stringify({ ...JSON.parse(fs.readFileSync(manifest, 'utf8')), store: 'another' }));
    expect(cli(upload).stderr).toContain('mismatch: store');
});

test.each([
    ['release market -p android --expected-build 42', 'release 42'],
    ['store market -p android --status-build 42', 'crossbind store state approved'],
])('runs %s for a single store without building', (args, message) => {
    const result = cli(args);
    expect(result.status, result.stderr).toBe(0);
    expect(result.stdout).toContain(message);
    expect(fs.existsSync(upath.join(cwd, 'built'))).toBe(false);
});

test.each([
    ['store market -p android --status-build 43', 'no unique store release'],
    ['store market -p android --status-build 42 --send', 'cannot be combined'],
    ['release market -p android --expected-build 0'],
    ['release -p android --expected-build 42'],
])('rejects %s without building', (args, message) => {
    const result = cli(args);
    expect(result.status).not.toBe(0);
    if (message) expect(result.stderr).toContain(message);
    expect(fs.existsSync(upath.join(cwd, 'built'))).toBe(false);
});

test('iOS archives are pinned to the project and team, checked recursively and isolated from later changes', async () => {
    const plan = { platform: 'ios', store: appStore(), form: 'xcarchive', number: 42,
        product: { id: 'dev.example.demo', team: 'A', version: '1.2.3' } };
    const file = upath.join(cwd, 'build.xcarchive');
    fs.mkdirSync(upath.join(file, 'Products'), { recursive: true });
    fs.writeFileSync(upath.join(file, 'Products/demo'), 'original');
    const alias = upath.join(cwd, 'alias');
    fs.symlinkSync(file, alias, 'junction');
    await expect(savePackage(upath.join(alias, 'nested', 'copy'), plan, [{ file, form: plan.form }])).rejects.toThrow('outside the build output');
    expect(fs.existsSync(upath.join(file, 'nested'))).toBe(false);
    const folder = upath.join(cwd, 'saved');
    await savePackage(folder, plan, [{ file, form: plan.form }]);
    await expect(savePackage(folder, plan, [{ file, form: plan.form }])).rejects.toThrow(/EEXIST/);
    const read = (target = plan) => withPackageCopy(work => openPackage(folder, target, work));
    for (const key of ['id', 'version', 'team']) {
        await expect(read({ ...plan, product: { ...plan.product, [key]: 'different' } })).rejects.toThrow('mismatch: ' + key);
    }
    const archive = upath.join(folder, 'app.xcarchive');
    await withPackageCopy(async work => {
        const { files: [copy] } = await openPackage(folder, plan, work);
        fs.writeFileSync(upath.join(archive, 'Products/demo'), 'changed');
        expect(fs.readFileSync(upath.join(copy.file, 'Products/demo'), 'utf8')).toBe('original');
    });
    await expect(read()).rejects.toThrow('changed');
    fs.symlinkSync(file, upath.join(archive, 'outside'), 'junction');
    await expect(read()).rejects.toThrow('unexpected file type');
});
