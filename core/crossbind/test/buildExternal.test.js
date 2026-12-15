import {
    describe, test, expect, vi, beforeEach, afterEach,
} from 'vitest';
import fs from 'node:fs';
import os from 'node:os';
import upath from 'upath';

const holder = { config: null, targets: [] };
vi.mock('../src/state/index.js', () => ({
    default: {
        get config() { return holder.config; },
        set config(v) { holder.config = v; },
        get targets() { return holder.targets; },
    },
}));
vi.mock('../src/actions/buildLib.js', () => ({ default: vi.fn() }));

// What each upstream release extracts to, keyed by its archive.
const RELEASES = {
    'demo-1.0.tar.gz': 'int f(void) {\n    return 1;\n}\n',
    'demo-2.0.tar.gz': 'int f(void) {\n    return 3;\n}\n',
};

const extractions = { count: 0 };

// download as far as buildExternal sees it: a tree is kept while it came from the same archive.
vi.mock('../src/kit/download.js', async (importOriginal) => ({
    ...(await importOriginal()),
    default: vi.fn(async (urls, { to: output }) => {
        const archive = upath.basename([urls].flat()[0]);
        const marker = `${output}/source.archive`;
        if (fs.existsSync(`${output}/source`) && fs.existsSync(marker) && fs.readFileSync(marker, 'utf8') === archive) return { path: `${output}/source`, isNew: false };
        extractions.count += 1;
        fs.rmSync(`${output}/source`, { recursive: true, force: true });
        fs.mkdirSync(`${output}/source`, { recursive: true });
        fs.writeFileSync(`${output}/source/lib.c`, RELEASES[archive]);
        fs.writeFileSync(marker, archive);
        return { path: `${output}/source`, isNew: true };
    }),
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
});

afterEach(() => {
    fs.rmSync(dir, { recursive: true, force: true });
});

function release(nativeVersion, build = {}) {
    holder.config = {
        general: { name: 'demo' },
        package: { nativeVersion },
        build: {
            getURL: (version) => `https://example.invalid/demo-${version}.tar.gz`,
            patches: [{ file: upath.join(dir, 'fix.patch') }],
            ...build,
        },
        paths: { build: upath.join(dir, 'build'), project: dir, output: upath.join(dir, 'dist') },
    };
}

const source = () => fs.readFileSync(upath.join(dir, 'build', 'source', 'lib.c'), 'utf8');

describe('buildExternal applies the recipe patches', () => {
    test('before replaceList, so crossbind edits the source as patched', async () => {
        release('1.0', { replaceList: [{ regex: 'return 2;', replacement: 'return 4;', paths: ['lib.c'] }] });
        await buildExternal({});
        expect(source()).toContain('return 4;');
        expect(buildLib).toHaveBeenCalledTimes(1);
    });

    test('once: the next build of the same release keeps the patched tree', async () => {
        release('1.0');
        await buildExternal({});
        await buildExternal({});
        expect(source()).toContain('return 2;');
        expect(extractions.count).toBe(1);
        expect(buildLib).toHaveBeenCalledTimes(2);
    });

    test('again after a patch that failed is restored, as an edit undone or a branch switched back leaves it', async () => {
        release('1.0');
        await buildExternal({});
        fs.writeFileSync(upath.join(dir, 'fix.patch'), PATCH.replace('-    return 1;', '-    return 9;'));
        await expect(buildExternal({})).rejects.toThrow(/fix\.patch does not apply/);

        fs.writeFileSync(upath.join(dir, 'fix.patch'), PATCH);
        await buildExternal({});
        expect(source()).toContain('return 2;');
    });

    test('and a release they no longer fit stops every build, not only the first', async () => {
        release('1.0');
        await buildExternal({});
        expect(source()).toContain('return 2;');

        release('2.0');
        await expect(buildExternal({})).rejects.toThrow(/fix\.patch does not apply/);
        await expect(buildExternal({})).rejects.toThrow(/fix\.patch does not apply/);
        expect(buildLib).toHaveBeenCalledTimes(1);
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
            general: { name: 'demo' }, build: {}, allDependencies: [],
            paths: { build: dir + '/build', output: dir + '/dist' },
            library: { root: dir, features: {}, recipe: { source: 'src', build() {} } },
        };
        fs.mkdirSync(dir + '/src');
        fs.writeFileSync(dir + '/src/lib.c', 'initial');
    });

    test('keeps just the trees needed together and leaves unrelated folders alone', async () => {
        await buildExternal(params);
        const [old] = trees();
        expect(trees()).toHaveLength(1);
        fs.mkdirSync(dir + '/build/sources/unrelated');
        holder.config.library.recipe.edits = ({ arch }) => [{ files: ['lib.c'], find: 'initial', replace: arch }];
        await buildExternal(params);
        const plans = vi.mocked(buildLib).mock.lastCall[1].plans;
        const sources = [...plans.values()].map(plan => plan.source);
        expect(sources.map(folder => fs.readFileSync(folder + '/lib.c', 'utf8'))).toEqual(params.arch);
        expect(trees()).not.toContain(old);
        expect(trees()).toEqual([...sources.map(folder => upath.basename(folder)), 'unrelated'].sort());
        holder.config.library.recipe.edits = [];
        fs.writeFileSync(dir + '/src/lib.c', 'updated');
        await buildExternal(params);
        expect(trees()).toHaveLength(2);
        expect(trees()).toContain('unrelated');
    });

    test('failed preparation cannot accumulate partial batches or erase the last complete one', async () => {
        await buildExternal(params);
        const ready = trees();
        holder.config.library.recipe.edits = ({ arch }) => arch === 'x64' ? [{ files: ['lib.c'], find: 'missing', replace: 'x' }] : [];
        for (const value of ['one', 'two']) {
            fs.writeFileSync(dir + '/src/lib.c', value);
            await expect(buildExternal(params)).rejects.toThrow(/matched nothing/);
            expect(trees()).toEqual(ready);
        }
    });
});
