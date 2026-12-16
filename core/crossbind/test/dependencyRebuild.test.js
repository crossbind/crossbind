import { describe, test, expect, beforeEach, afterEach } from 'vitest';
import fs from 'node:fs';
import os from 'node:os';
import upath from 'upath';
import {
    orderByDependencies, getRebuildDeps, computeDependenciesStamp, cleanDepsCache,
} from '../src/utils/dependencyRebuild.js';

const dep = (name, extra = {}) => ({
    general: { name },
    package: { name: `@crossbind/extension-${name}`, nativeVersion: '1.0.0' },
    export: { libName: [name] },
    paths: { project: `/virtual/${name}` },
    allDependencies: [],
    ...extra,
});

describe('orderByDependencies', () => {
    test('orders a dependency before its dependent', () => {
        const proj = dep('proj');
        const gdal = dep('gdal', { allDependencies: [proj] });

        const result = orderByDependencies([gdal, proj]);

        expect(result.map((d) => d.general.name)).toEqual(['proj', 'gdal']);
    });

    test('keeps order for independent deps and ignores subdeps outside the set', () => {
        const outside = dep('outside');
        const a = dep('a', { allDependencies: [outside] });
        const b = dep('b');

        const result = orderByDependencies([a, b]);

        expect(result.map((d) => d.general.name)).toEqual(['a', 'b']);
    });

    test('tolerates cycles without infinite loop', () => {
        const a = dep('a');
        const b = dep('b', { allDependencies: [a] });
        a.allDependencies = [b];

        const result = orderByDependencies([a, b]);

        expect(result).toHaveLength(2);
    });
});

describe('getRebuildDeps', () => {
    const savedEnv = process.env.CROSSBIND_REBUILD_DEPS;

    afterEach(() => {
        if (savedEnv === undefined) delete process.env.CROSSBIND_REBUILD_DEPS;
        else process.env.CROSSBIND_REBUILD_DEPS = savedEnv;
    });

    test('returns deps flagged via rebuild without a selector', () => {
        const flagged = dep('gdal', { rebuild: true });
        const plain = dep('zlib');

        const result = getRebuildDeps([flagged, plain], undefined);

        expect(result.map((d) => d.general.name).sort()).toEqual(['gdal']);
    });

    test('selector "all" selects every dependency', () => {
        const deps = [dep('a'), dep('b')];

        expect(getRebuildDeps(deps, 'all')).toHaveLength(2);
        expect(getRebuildDeps(deps, true)).toHaveLength(2);
        expect(getRebuildDeps(deps, '1')).toHaveLength(2);
    });

    test('comma list matches general.name, package.name and alias.package', () => {
        const byGeneral = dep('gdal');
        const byPackage = dep('proj');
        const byAlias = dep('zlib', { general: { name: 'zlib', alias: { package: '@crossbind/extension-z' } } });
        const unmatched = dep('tiff');

        const result = getRebuildDeps(
            [byGeneral, byPackage, byAlias, unmatched],
            'gdal, @crossbind/extension-proj, @crossbind/extension-z',
        );

        expect(result.map((d) => d.general.name).sort()).toEqual(['gdal', 'proj', 'zlib']);
    });

    test('returns empty when nothing is flagged and no selector given', () => {
        expect(getRebuildDeps([dep('a')], undefined)).toEqual([]);
    });

    test('falls back to CROSSBIND_REBUILD_DEPS env when rebuildOption is undefined', () => {
        process.env.CROSSBIND_REBUILD_DEPS = 'gdal';

        expect(getRebuildDeps([dep('gdal'), dep('proj')], undefined).map((d) => d.general.name)).toEqual(['gdal']);
    });

    test('explicit empty rebuildOption disables the env fallback', () => {
        process.env.CROSSBIND_REBUILD_DEPS = 'gdal';

        expect(getRebuildDeps([dep('gdal')], '')).toEqual([]);
    });
});

describe('cleanDepsCache / computeDependenciesStamp (fs-backed)', () => {
    let tmpDir;

    beforeEach(() => {
        tmpDir = upath.normalize(fs.mkdtempSync(upath.join(os.tmpdir(), 'crossbind-rebuild-')));
    });

    afterEach(() => {
        fs.rmSync(tmpDir, { recursive: true, force: true });
    });
    describe('cleanDepsCache', () => {
        test('removes the whole deps cache and returns removed names', () => {
            fs.mkdirSync(upath.join(tmpDir, 'deps/z/dist'), { recursive: true });
            fs.mkdirSync(upath.join(tmpDir, 'deps/gdal'), { recursive: true });
            fs.writeFileSync(upath.join(tmpDir, 'deps/z.lock'), '1');

            const removed = cleanDepsCache(tmpDir);

            expect(removed.sort()).toEqual(['gdal', 'z']);
            expect(fs.existsSync(upath.join(tmpDir, 'deps'))).toBe(false);
        });

        test('removes only the named deps with their locks, keeps the rest', () => {
            fs.mkdirSync(upath.join(tmpDir, 'deps/z'), { recursive: true });
            fs.mkdirSync(upath.join(tmpDir, 'deps/gdal'), { recursive: true });
            fs.writeFileSync(upath.join(tmpDir, 'deps/z.lock'), '1');

            const removed = cleanDepsCache(tmpDir, ['z']);

            expect(removed).toEqual(['z']);
            expect(fs.existsSync(upath.join(tmpDir, 'deps/z'))).toBe(false);
            expect(fs.existsSync(upath.join(tmpDir, 'deps/z.lock'))).toBe(false);
            expect(fs.existsSync(upath.join(tmpDir, 'deps/gdal'))).toBe(true);
        });

        test('returns empty when there is no deps cache', () => {
            expect(cleanDepsCache(upath.join(tmpDir, 'missing'))).toEqual([]);
        });
    });

    describe('computeDependenciesStamp', () => {
        test('tracks the linked directories and their targets independently of graph order', () => {
            const item = name => dep(name, { paths: { cmakeDir: upath.join(tmpDir, name) } });
            const a = item('z'), b = item('png');
            expect(computeDependenciesStamp([a, b])).toBe('none');
            for (const d of [a, b]) fs.mkdirSync(upath.join(d.paths.cmakeDir, 'one'), { recursive: true });
            const stamp = computeDependenciesStamp([a, b]);
            expect(stamp).not.toBe('none');
            expect(computeDependenciesStamp([b, a])).toBe(stamp);
            fs.mkdirSync(upath.join(a.paths.cmakeDir, 'two'));
            expect(computeDependenciesStamp([a, b])).not.toBe(stamp);
        });
    });
});
