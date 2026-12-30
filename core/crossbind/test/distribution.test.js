import { spawnSync } from 'node:child_process';
import fs from 'node:fs';
import os from 'node:os';
import upath from 'upath';
import { afterEach, expect, test, vi } from 'vitest';
import { checkExtensions, planFor, planStores, versionsOf } from '../src/publish/plan.js';
import { apart, common, filesOf, forBuild, pack as packFiles, publishProducts } from '../src/publish/distribution.js';
import { machine } from '../src/publish/settings.js';
import { inTurn, percentage } from '../src/publish/commands.js';
import { takes as steamApps } from '../../../e2e/platform-steam/preview.mjs';

const pack = (name, from, makes) => ({ name, packager: { from: { any: from }, makes, make() {} } });
const zip = pack('zip', 'app', 'zip');
const sign = pack('sign', 'zip', 'signed');
const store = (takes, name = 'market') => ({ name, publisher: { takes, upload() {}, release() {} } });
const group = (platform, name = 'shell', extensions = [sign, zip]) => ({
    platform, config: { extensions: [...extensions, { name, outputs: { [name]: { forms: { any: ['app'] } } } }], general: { name: 'demo' } }, buildType: 'release',
    output: { name, forms: { any: ['app'] }, runsOn: () => true, product: {} },
    jobs: [{ platform, output: name, arch: 'x64' }],
});
const select = (groups, publisher, options = {}) => planStores(groups, [publisher], { command: 'upload', names: [publisher.name], ...options });

test('a publisher names the files of a numbered package on its platform', () => {
    const check = numbered => checkExtensions([store({ example: { form: 'bundle', beside: ['notes'], numbered } })]);
    expect(() => check({ bundle: { name: 'demo.bin' } })).not.toThrow();
    expect(() => check({})).toThrow(/main form/);
    for (const name of ['../bundle', 'sub/bundle', 'sub\\bundle', 'package.json', 'PACKAGE.JSON']) {
        expect(() => check({ bundle: { name } })).toThrow(/invalid numbered/);
    }
    expect(() => check({ bundle: { name: 'demo' }, notes: { name: 'DEMO' } })).toThrow(/invalid numbered/);
    expect(() => check({ bundle: { name: 'demo' }, extra: { name: 'extra' } })).toThrow(/invalid numbered/);
});

test('follows a chain in dependency order and stops at the requested form', () => {
    expect(planFor(group('linux'), store({ linux: { form: 'signed' } })).packagers).toEqual([zip, sign]);
    expect(planFor(group('linux'), store({ linux: { form: 'zip' } })).packagers).toEqual([zip]);
    expect(planFor(group('linux'), store({ linux: { form: 'app' } })).packagers).toEqual([]);
});

test('a store that names machines gets the files of those alone', () => {
    const jobs = ['arm64', 'x64'].map(arch => ({ platform: 'android', output: 'shell', arch }));
    const phones = store({ android: { form: 'app', arch: ['arm64'] } });
    checkExtensions([phones]);
    expect(planFor({ ...group('android'), jobs }, phones).jobs).toEqual([jobs[0]]);
    expect(planFor({ ...group('android'), jobs: [jobs[1]] }, phones).why).toMatch(/selected machines/);
    expect(planFor({ ...group('android'), jobs }, store({ android: { form: 'app' } })).jobs).toEqual(jobs);
});

test('does not pack a debug build', () => {
    expect(planFor({ ...group('linux'), buildType: 'debug' }).packagers).toEqual([]);
});

test('a missing conversion stops a named store', () => {
    expect(() => select([group('linux')], store({ linux: { form: 'deb' } }))).toThrow(/deb/);
});

test('two providers of a form require a choice', () => {
    expect(() => planFor(group('linux', 'shell', [zip, pack('other', 'app', 'zip')]))).toThrow(/zip/);
});

test('a store takes the requested form from only one output per platform', () => {
    expect(() => select([group('linux'), group('linux', 'other')], store({ linux: { form: 'zip' } }))).toThrow(/-o/);
});

test('a platform store releases separately, any groups all platforms', () => {
    const groups = [group('linux'), group('windows')];
    const calls = select(groups, store({ linux: {}, windows: {} }), { command: 'release' });
    expect(calls.map(([plan]) => plan.platform)).toEqual(['linux', 'windows']);
    const [place] = select(groups, store({ any: {} }));
    expect(place.map(plan => plan.platform)).toEqual(['linux', 'windows']);
    place[0].product = { version: '1', minimumSystem: 'a' };
    place[1].product = { version: '1', minimumSystem: 'b' };
    expect(versionsOf(place)).toEqual([]);
    expect(common(place.map(plan => plan.product))).toEqual({ version: '1' });
    place[1].product.version = '2';
    expect(versionsOf(place)[0]).toMatch(/1 for linux and 2 for windows/);
});

test('one Steam preview receives only the app folder for each requested machine', async () => {
    const steam = store(steamApps, 'steam');
    checkExtensions([steam]);
    const groups = ['linux', 'windows'].map(platform => ({
        ...group(platform, 'game', []),
        files: [{ name: platform, form: 'app', arch: 'x64' }, { name: platform + '.debug', form: 'symbols' }],
    }));
    const calls = select(groups, steam);
    expect(calls).toHaveLength(1);
    const files = (await Promise.all(calls[0].map(plan => packFiles(plan, {}, true)))).flat();
    expect(files).toMatchObject([
        { platform: 'linux', form: 'app', arch: 'x64' },
        { platform: 'windows', form: 'app', arch: 'x64' },
    ]);
});

test('a project store receives one project across targets', () => {
    const groups = [group('linux'), group('windows')];
    for (const item of groups) delete item.output.product;
    const calls = select(groups, store({ project: {} }));
    expect(calls).toHaveLength(1);
    expect(calls[0][0].jobs).toHaveLength(2);
});

test('a store cannot request a project and files together', () => {
    expect(() => checkExtensions([store({ project: {}, any: {} })])).toThrow(/stands alone/);
});

test('an explicitly requested platform cannot be silently skipped', () => {
    expect(() => select([group('linux'), group('windows')], store({ linux: {} }), { explicit: { platform: ['windows'] } })).toThrow(/windows/);
});

test('a store cannot overwrite another file of the same name', () => {
    expect(() => apart([{ file: 'one', name: 'Demo.zip' }, { file: 'two', name: 'demo.zip' }], 'store')).toThrow(/demo.zip/);
});

test.each(['0', '1.002', '101', '3x', ' 1', '-1'])('rejects invalid rollout %s', value => {
    expect(() => percentage(value)).toThrow(/rollout/);
});

test.each([
    ['release', { rollout: percentage('10%') }, 'release retry --rollout 10'],
    ['send', {}, 'store retry --send'],
    ['upload', { platform: ['linux'], output: ['shell'], arch: ['x64'] }, 'upload retry -o shell -p linux -a x64'],
])('keeps the original scope when resuming %s', async (command, line, expected) => {
    const places = ['one', 'retry'].map(name => [planFor(group('linux'), store({ any: {} }, name))]);
    await expect(inTurn(command, places, line, {}, async place => {
        if (place === places[1]) throw new Error('failed');
    })).rejects.toThrow('crossbind ' + expected);
});

let temporary;
function folder() {
    const dir = fs.mkdtempSync(upath.join(os.tmpdir(), 'crossbind-products-'));
    temporary = dir;
    vi.spyOn(os, 'homedir').mockReturnValue(dir);
    return dir;
}

// A packager that names its file after the app's id; one an extension brought says which in by.
const needing = (name, by) => ({ name, ...(by && { by }), packager: { from: { any: 'app' }, makes: name, needs: { id: { why: `${name} names its file after the app's id` } }, make() {} } });
const building = (dir, extensions) => {
    const one = group('windows', 'shell', extensions);
    return { ...one, config: { ...one.config, paths: { project: dir, build: dir } }, output: { ...one.output, product: { facts: () => ({}) } } };
};

test('a build stops at a packager the project lists without what it needs, and leaves out one an extension brought', async () => {
    const dir = folder();
    const warned = vi.spyOn(console, 'warn').mockImplementation(() => {});
    await expect(forBuild([building(dir, [needing('msix'), needing('nsis', 'app')])], { settings: {} }, () => {}))
        .rejects.toThrow(new Error("crossbind: msix names its file after the app's id: set its id."));
    const [plan] = await forBuild([building(dir, [needing('nsis', 'app')])], { settings: {} }, () => {});
    expect(plan.packagers).toEqual([]);
    expect(warned).toHaveBeenLastCalledWith('crossbind: skipping nsis for windows.');
});

afterEach(() => {
    vi.restoreAllMocks();
    if (temporary) fs.rmSync(temporary, { recursive: true, force: true });
    temporary = undefined;
});

test('a packager tracking the project ignores its own published files but sees input edits', async () => {
    const root = upath.normalize(folder());
    const plan = group('linux');
    plan.config.paths = { project: root, base: root, build: root + '/.crossbind/build', output: root + '/release' };
    plan.jobs[0].target = { platform: 'linux', arch: 'x64' };
    plan.files = [{ file: root + '/app', form: 'app' }];
    plan.product = {};
    fs.writeFileSync(root + '/app', 'binary');
    fs.writeFileSync(root + '/note.txt', 'one');
    const bundle = pack('bundle', 'app', 'zip');
    bundle.packager.inputs = () => [root];
    bundle.packager.make = vi.fn(({ work }) => {
        fs.copyFileSync(root + '/note.txt', work + '/demo.zip');
        return ['demo.zip'];
    });
    plan.packagers = [bundle];
    const build = () => packFiles(plan, { signature: () => [] }, false);
    await build();
    await build();
    expect(bundle.packager.make).toHaveBeenCalledTimes(1);
    fs.writeFileSync(root + '/note.txt', 'two');
    await build();
    expect(bundle.packager.make).toHaveBeenCalledTimes(2);
    expect(fs.readFileSync(root + '/release/demo.zip', 'utf8')).toBe('two');
});

test.each(['plain', 'product'])('publishes a changed %s binary without overwriting a loaded file', async kind => {
    const dir = folder();
    const paths = { output: dir + '/release', build: dir + '/build' };
    const file = dir + '/binary';
    const name = 'demo';
    const files = filesOf({ [file]: kind === 'plain' ? name : { name, form: 'binary' } }, dir);
    const plan = { ...group('macos'), config: { paths }, files };
    fs.writeFileSync(file, 'first');
    await publishProducts([plan]);
    fs.linkSync(paths.output + '/demo', dir + '/loaded');
    fs.writeFileSync(file, 'second');
    await publishProducts([plan]);
    expect(fs.readFileSync(paths.output + '/demo', 'utf8')).toBe('second');
    expect(fs.readFileSync(dir + '/loaded', 'utf8')).toBe('first');
});

test('a generated project keeps build products and editor files between builds', async () => {
    const dir = folder();
    const file = dir + '/work';
    const output = dir + '/release';
    const paths = { output, build: dir + '/build' };
    const plan = { config: { paths }, output: { name: 'shell', product: {} }, platform: 'ios', buildType: 'release' };
    fs.mkdirSync(file + '/app.xcodeproj', { recursive: true });
    fs.writeFileSync(file + '/app.xcodeproj/project.pbxproj', 'one');
    fs.writeFileSync(file + '/old', 'obsolete');
    fs.writeFileSync(file + '/edited', 'original');
    const build = async () => {
        const entries = fs.readdirSync(file).map(name => [file + '/' + name, 'demo/' + name]);
        plan.files = filesOf({ [file]: { form: 'project' }, ...Object.fromEntries(entries) }, file);
        await publishProducts([plan]);
    };
    await build();
    fs.mkdirSync(output + '/demo/build');
    fs.writeFileSync(output + '/demo/build/binary', 'linked');
    fs.writeFileSync(output + '/demo/app.xcodeproj/workspace', 'mine');
    fs.writeFileSync(output + '/demo/edited', 'local edit');
    fs.writeFileSync(file + '/app.xcodeproj/project.pbxproj', 'two');
    fs.unlinkSync(file + '/old');
    fs.unlinkSync(file + '/edited');
    await build();
    expect(fs.readFileSync(output + '/demo/app.xcodeproj/project.pbxproj', 'utf8')).toBe('two');
    expect(fs.readFileSync(output + '/demo/build/binary', 'utf8')).toBe('linked');
    expect(fs.readFileSync(output + '/demo/app.xcodeproj/workspace', 'utf8')).toBe('mine');
    expect(fs.readFileSync(output + '/demo/edited', 'utf8')).toBe('local edit');
    expect(fs.existsSync(output + '/demo/old')).toBe(false);
});

test('an app of a lost record is not replaced, and the error names the way out', async () => {
    const dir = folder();
    const file = dir + '/work';
    const app = dir + '/release/demo.app';
    fs.mkdirSync(file);
    const plans = [{ config: { paths: { output: dir + '/release', build: dir + '/build' } }, output: { product: {} }, files: [{ file, name: 'demo.app' }] }];
    fs.writeFileSync(file + '/index-1.js', 'old');
    await publishProducts(plans);
    fs.renameSync(file + '/index-1.js', file + '/index-2.js');
    fs.rmSync(dir + '/build', { recursive: true });
    await expect(publishProducts(plans)).rejects
        .toThrow(/demo\.app: .*no record of writing index-1\.js.* \S+\/build is deleted\. Move or delete \S+demo\.app, then build again\.$/);
    expect(fs.readdirSync(app)).toEqual(['index-1.js']);
    fs.rmSync(app, { recursive: true });
    await publishProducts(plans);
    expect(fs.readdirSync(app)).toEqual(['index-2.js']);
});

test('replacing an app removes old resources, keeps framework links and leaves other products alone', async () => {
    const dir = folder();
    const file = dir + '/work';
    const output = dir + '/release';
    fs.mkdirSync(file + '/lib', { recursive: true });
    if (process.platform !== 'win32') fs.symlinkSync('lib', file + '/current');
    const plans = [{ config: { paths: { output, build: dir + '/build' } }, output: { product: {} }, files: [{ file, name: 'demo.app' }] }];
    fs.writeFileSync(file + '/old', 'old');
    await publishProducts(plans);
    fs.writeFileSync(output + '/keep', 'keep');
    fs.unlinkSync(file + '/old');
    fs.writeFileSync(file + '/lib/data', 'new');
    await publishProducts(plans);
    fs.writeFileSync(output + '/demo.app/unrelated', 'user data');
    await expect(publishProducts(plans)).rejects.toThrow(/unrelated/);
    expect(fs.readFileSync(output + '/demo.app/unrelated', 'utf8')).toBe('user data');
    expect(fs.existsSync(output + '/demo.app/old')).toBe(false);
    expect(fs.readFileSync(output + '/keep', 'utf8')).toBe('keep');
    if (process.platform !== 'win32') expect(fs.readlinkSync(output + '/demo.app/current')).toBe('lib');
});

const provider = { name: 'sign', settings: {
    KEY: { help: 'file', isFile: true }, PASSWORD: { help: 'password', isSecret: true },
    TOKEN: { help: 'token', isSecret: true }, USER: { help: 'name' },
} };

test('listing masks passwords and inline key material, even from the environment', () => {
    folder();
    const envVars = { CROSSBIND_PASSWORD: 'hidden', CROSSBIND_KEY: '-----BEGIN PRIVATE KEY-----\nhidden' };
    const system = machine([provider], { envVars, terminal: null });
    expect(system.settings.PASSWORD).toBe('hidden');
    expect(system.shownOf('PASSWORD')).toContain('CROSSBIND_PASSWORD');
    expect(system.shownOf('PASSWORD')).not.toContain('hidden');
    expect(system.shownOf('KEY')).not.toContain('hidden');
});

test('an empty setting in the config file, as earlier versions wrote each, is one that is not set', () => {
    const home = folder();
    fs.mkdirSync(home + '/.crossbind');
    fs.writeFileSync(home + '/.crossbind/config.json', JSON.stringify({ KEY: '', USER: '' }));
    const system = machine([provider], { envVars: {}, keychain: new Map(), terminal: null });
    for (const name of ['KEY', 'USER']) {
        expect(system.settings[name]).toBeUndefined();
        expect(system.shownOf(name)).toBeNull();
    }
});

test('a generated password cannot be lost without a terminal and a keychain', async () => {
    const home = folder();
    const saved = new Map();
    const keychain = { get: key => saved.get(key), delete: key => saved.delete(key), set: (key, value) => key !== 'PASSWORD' && saved.set(key, value) };
    const system = machine([provider], { envVars: {}, keychain, terminal: null });
    await expect(system.saveSettings({ TOKEN: 'first', PASSWORD: 'new', USER: 'name' })).rejects.toThrow(/no keychain/);
    expect(saved.size).toBe(0);
    expect(fs.existsSync(home + '/.crossbind/config.json')).toBe(false);
});

test('a generated password is displayed once on the terminal and kept for this run', async () => {
    folder();
    const ask = vi.fn();
    const keychain = { get() {}, set: () => false };
    const system = machine([provider], { envVars: {}, keychain, terminal: { ask } });
    await system.saveSettings({ PASSWORD: 'generated' });
    expect(ask).toHaveBeenCalledTimes(1);
    expect(ask.mock.calls[0][0]).toContain('generated');
    expect(system.settings.PASSWORD).toBe('generated');
    expect(system.shownOf('PASSWORD')).not.toContain('generated');
});

test('a new key kept on this machine alone is told of with the command that prints it', async () => {
    folder();
    const told = vi.spyOn(console, 'log').mockImplementation(() => {});
    const signer = { ...provider, keys: { release: { settings: ['PASSWORD'] } } };
    await machine([signer], { envVars: {}, keychain: new Map(), terminal: null }).saveSettings({ PASSWORD: 'new' });
    expect(told.mock.calls.flat()).toEqual([expect.stringContaining('crossbind key export release prints it')]);
});

test('the cache key changes with the password but contains no password', () => {
    folder();
    const envVars = { CROSSBIND_PASSWORD: 'password-one' };
    const system = machine([provider], { envVars, keychain: new Map(), terminal: null });
    const first = system.signature(provider);
    expect(JSON.stringify(first)).not.toContain('password-one');
    envVars.CROSSBIND_PASSWORD = 'password-two';
    expect(system.signature(provider)).not.toEqual(first);
});

test('a CLI upload validates all versions before building, then sends both products in one call', () => {
    const cwd = folder();
    fs.writeFileSync(cwd + '/package.json', JSON.stringify({ name: 'demo', type: 'module', version: '1.0.0' }));
    fs.writeFileSync(cwd + '/crossbind.config.mjs', `import fs from 'node:fs';
const note = event => fs.appendFileSync('events', JSON.stringify(event) + '\\n');
const ext = (name, spec) => ({ name, root: import.meta.dirname, contract: 13, ...spec });
export default {
    name: 'demo', output: 'shell', platforms: ['linux', 'windows'], stores: ['market'],
    extensions: [
        ext('shell', { outputs: { shell: {
            runsOn: ({ platform }) => ['linux', 'windows'].includes(platform),
            forms: { any: ['app'] },
            product: { facts: ({ platform }) => ({
                minimumSystem: platform, version: process.env.MIXED && platform === 'windows' ? '2.0.0' : '1.0.0',
            }) },
            assemble({ work, platform }) {
                note(['built', platform]);
                const file = work + '/demo';
                fs.writeFileSync(file, platform);
                return { [file]: { form: 'app' } };
            },
        } } }),
        ext('bundle', { packager: {
            from: { any: 'app' }, makes: 'bundle',
            make({ platform, work, file }) {
                const out = work + '/' + platform + '.pkg';
                fs.copyFileSync(file, out);
                return [out];
            },
        } }),
        ext('market', { publisher: {
            takes: { any: {} },
            upload({ files, product }) {
                note(['upload', product.version, product.minimumSystem ?? null,
                    files.map(item => [item.name, item.product.minimumSystem, fs.readFileSync(item.file, 'utf8')])]);
            },
        } }),
    ],
};`);
    const upload = MIXED => spawnSync(process.execPath, [upath.resolve(import.meta.dirname, '../src/cli.js'), 'upload'], {
        cwd, encoding: 'utf8', env: { ...process.env, MIXED, HOME: cwd, USERPROFILE: cwd, CROSSBIND_PLATFORM: '' },
    });
    const conflict = upload('yes');
    expect(conflict.status).not.toBe(0);
    expect(conflict.stderr).toContain('one version');
    expect(fs.existsSync(cwd + '/events')).toBe(false);
    const ok = upload('');
    expect(ok.status, ok.stderr).toBe(0);
    expect(fs.readFileSync(cwd + '/events', 'utf8').trim().split('\n').map(row => JSON.parse(row))).toEqual([
        ['built', 'linux'], ['built', 'windows'],
        ['upload', '1.0.0', null, [['linux.pkg', 'linux', 'linux'], ['windows.pkg', 'windows', 'windows']]],
    ]);
});

test('a command reads an account once and invalidates it on write and delete', async () => {
    folder();
    const keychain = new Map();
    const read = vi.spyOn(keychain, 'get');
    const system = machine([provider], { envVars: {}, keychain, terminal: null });
    expect(system.settings.PASSWORD).toBeUndefined();
    expect(system.settings.PASSWORD).toBeUndefined();
    expect(read).toHaveBeenCalledTimes(1);
    await system.saveSettings({ PASSWORD: 'new' });
    expect(system.settings.PASSWORD).toBe('new');
    system.deleteSetting('PASSWORD');
    expect(system.settings.PASSWORD).toBeUndefined();
});

test.each(['10', '12.5%', '0.01', '100'])('accepts a rollout of %s', value => {
    expect(percentage(value)).toBe(parseFloat(value));
});

test('a release skips config-only stores without a release step and honors explicit choices', () => {
    const first = store({ any: {} }, 'first');
    const second = store({ any: {} }, 'second');
    const uploadOnly = store({ any: {} }, 'upload-only');
    delete uploadOnly.publisher.release;
    const release = (names, rollout) => planStores([group('linux')], [first, second, uploadOnly], {
        command: 'release', configNames: ['second', 'upload-only', 'first'], names, rollout,
    }).map(([{ store }]) => store.name);
    expect(release()).toEqual(['second', 'first']);
    expect(release(['first'])).toEqual(['first']);
    expect(() => release(['upload-only'])).toThrow(/has no release step/);
    expect(() => release(['missing'])).toThrow(/no publisher named missing/);
    first.publisher.canStage = true;
    expect(() => release(['first', 'second'], 10)).toThrow(/second cannot stage/);
});
