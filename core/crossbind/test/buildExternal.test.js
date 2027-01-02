import {
    describe, test, expect, vi, beforeEach, afterEach,
} from 'vitest';
import fs from 'node:fs';
import os from 'node:os';
import upath from 'upath';

const holder = { config: null, targets: [] };

const built = { isFresh: false };
vi.mock('../src/actions/buildLib.js', () => ({ default: vi.fn(), isArchiveFresh: () => built.isFresh }));

// What each upstream release extracts to, keyed by its archive.
const RELEASES = {
    'demo-1.0.tar.gz': 'int f(void) {\n    return 1;\n}\n',
    'demo-2.0.tar.gz': 'int f(void) {\n    return 3;\n}\n',
};

const extractions = { count: 0 };

vi.mock('../src/kit/download.js', async importOriginal => ({
    ...(await importOriginal()),
    default: async url => ({ path: upath.basename(url) }),
    extractArchive(archive, url, output) {
        extractions.count++;
        fs.mkdirSync(output + '/source');
        fs.writeFileSync(output + '/source/lib.c', RELEASES[archive]);
    },
}));

const { default: buildExternal } = await import('../src/actions/buildExternal.js');
const { default: buildLib } = await import('../src/actions/buildLib.js');

const PATCH = [
    'Upstream: https://example.invalid/commit/1',
    '',
    'diff --git a/lib.c b/lib.c',
    '--- a/lib.c',
    '+++ b/lib.c',
    '@@ -1,3 +1,3 @@',
    ' int f(void) {',
    '-    return 1;',
    '+    return 2;',
    ' }',
    '',
].join('\n');

let dir;

beforeEach(() => {
    dir = upath.normalize(fs.realpathSync(fs.mkdtempSync(upath.join(os.tmpdir(), 'crossbind-build-external-'))));
    fs.writeFileSync(upath.join(dir, 'fix.patch'), PATCH);
    holder.targets = [];
    vi.mocked(buildLib).mockClear();
    extractions.count = 0;
    built.isFresh = false;
});

afterEach(() => {
    fs.rmSync(dir, { recursive: true, force: true });
});

const params = { platform: ['linux'], runtime: ['mt'], buildType: ['release'], arch: ['x64'] };

function release(version, changes = {}) {
    holder.targets = [{ platform: 'linux', arch: 'x64', runtime: 'mt', buildType: 'release', path: 'linux-x64-mt-release' }];
    holder.config = {
        targets: holder.targets,
        general: { name: 'demo' }, build: {}, allDependencies: [],
        library: {
            root: dir, features: {}, version,
            recipe: {
                source: `https://example.invalid/demo-${version}.tar.gz`, sha256: version[0].repeat(64),
                patches: [{ file: 'fix.patch' }], build() {}, ...changes,
            },
        },
        paths: { build: dir + '/build', project: dir, output: dir + '/dist' },
    };
}

const source = () => {
    const { plans } = vi.mocked(buildLib).mock.lastCall[2];
    return fs.readFileSync(upath.join(plans.get(holder.targets[0].path).source, 'lib.c'), 'utf8');
};

describe('buildExternal applies the recipe patches', () => {
    test('before edits, so crossbind edits the source as patched', async () => {
        release('1.0', { edits: [{ find: 'return 2;', replace: 'return 4;', files: ['lib.c'] }] });
        await buildExternal(holder.config, params);
        expect(source()).toContain('return 4;');
        expect(buildLib).toHaveBeenCalledTimes(1);
    });

    test('once: the next build of the same release keeps the patched tree', async () => {
        release('1.0');
        await buildExternal(holder.config, params);
        await buildExternal(holder.config, params);
        expect(source()).toContain('return 2;');
        expect(extractions.count).toBe(1);
        expect(buildLib).toHaveBeenCalledTimes(2);
    });

    test('again after a patch that failed is restored, as an edit undone or a branch switched back leaves it', async () => {
        release('1.0');
        await buildExternal(holder.config, params);
        fs.writeFileSync(upath.join(dir, 'fix.patch'), PATCH.replace('-    return 1;', '-    return 9;'));
        await expect(buildExternal(holder.config, params)).rejects.toThrow(/fix\.patch does not apply/);

        fs.writeFileSync(upath.join(dir, 'fix.patch'), PATCH);
        await buildExternal(holder.config, params);
        expect(source()).toContain('return 2;');
    });

    test('and a release they no longer fit stops every build, not only the first', async () => {
        release('1.0');
        await buildExternal(holder.config, params);
        expect(source()).toContain('return 2;');

        release('2.0');
        await expect(buildExternal(holder.config, params)).rejects.toThrow(/fix\.patch does not apply/);
        await expect(buildExternal(holder.config, params)).rejects.toThrow(/fix\.patch does not apply/);
        expect(buildLib).toHaveBeenCalledTimes(1);
    });
});

describe('a library whose archives are this build\'s already', () => {
    const bundled = [{ name: 'vendored', files: ['lib.c'] }];
    const license = () => dir + '/dist/licenses/vendored/lib.c';

    test('gets no source, which a build without a compile does not read', async () => {
        release('1.0');
        built.isFresh = true;
        await buildExternal(holder.config, params);
        expect(extractions.count).toBe(0);
        expect(buildLib).toHaveBeenCalledTimes(1);

        built.isFresh = false;
        await buildExternal(holder.config, params);
        expect(extractions.count).toBe(1);
        expect(source()).toContain('return 2;');
    });

    test('gets it for a bundled license its output does not hold', async () => {
        release('1.0');
        holder.config.library.bundled = bundled;
        built.isFresh = true;
        await buildExternal(holder.config, params);
        expect(fs.readFileSync(license(), 'utf8')).toContain('return 2;');
        expect(extractions.count).toBe(1);

        fs.rmSync(dir + '/build', { recursive: true });
        await buildExternal(holder.config, params);
        expect(fs.existsSync(license())).toBe(true);
        expect(extractions.count).toBe(1);
    });
});

describe('a library built from a local folder', () => {
    const params = { platform: ['linux'], runtime: ['mt'], buildType: ['release'], arch: ['arm64', 'x64'] };
    const trees = () => fs.readdirSync(upath.join(dir, 'build', 'sources')).sort();
    beforeEach(() => {
        holder.targets = params.arch.map(arch => ({
            platform: 'linux', arch, runtime: 'mt', buildType: 'release', path: 'linux-' + arch + '-mt-release',
        }));
        holder.config = {
            targets: holder.targets,
            general: { name: 'demo' }, build: {}, allDependencies: [],
            paths: { build: dir + '/build', output: dir + '/dist' },
            library: { root: dir, features: {}, recipe: { source: 'src', build() {} } },
        };
        fs.mkdirSync(dir + '/src');
        fs.writeFileSync(dir + '/src/lib.c', 'initial');
    });

    test('keeps just the trees needed together and leaves unrelated folders alone', async () => {
        await buildExternal(holder.config, params);
        const [old] = trees();
        expect(trees()).toHaveLength(1);
        fs.mkdirSync(dir + '/build/sources/unrelated');
        holder.config.library.recipe.edits = ({ arch }) => [{ files: ['lib.c'], find: 'initial', replace: arch }];
        await buildExternal(holder.config, params);
        const plans = vi.mocked(buildLib).mock.lastCall[2].plans;
        const sources = [...plans.values()].map(plan => plan.source);
        expect(sources.map(folder => fs.readFileSync(folder + '/lib.c', 'utf8'))).toEqual(params.arch);
        expect(trees()).not.toContain(old);
        expect(trees()).toEqual([...sources.map(folder => upath.basename(folder)), 'unrelated'].sort());
        holder.config.library.recipe.edits = [];
        fs.writeFileSync(dir + '/src/lib.c', 'updated');
        await buildExternal(holder.config, params);
        expect(trees()).toHaveLength(2);
        expect(trees()).toContain('unrelated');
    });

    test('failed preparation cannot accumulate partial batches or erase the last complete one', async () => {
        await buildExternal(holder.config, params);
        const ready = trees();
        holder.config.library.recipe.edits = ({ arch }) => arch === 'x64' ? [{ files: ['lib.c'], find: 'missing', replace: 'x' }] : [];
        for (const value of ['one', 'two']) {
            fs.writeFileSync(dir + '/src/lib.c', value);
            await expect(buildExternal(holder.config, params)).rejects.toThrow(/matched nothing/);
            expect(trees()).toEqual(ready);
        }
    });
});
