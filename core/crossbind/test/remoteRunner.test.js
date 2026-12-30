import {
    describe, test, expect,
} from 'vitest';
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import upath from 'upath';
import {
    remoteRoots, baseMount, referencedPaths, REMOTE_EXCLUDE_RULES,
} from '../src/utils/remoteRunner.js';

const config = {
    paths: {
        base: '/w',
        native: ['/w/app/src/native'],
        header: ['/w/app/src/native'],
        cache: '/w/app/.crossbind',
        output: '/w/app/.crossbind/build',
        cli: '/w/core/crossbind/src',
    },
    allDependencies: [
        { paths: { output: '/w/lib/dist', native: ['/w/lib/src/native'], header: ['/w/lib/src/native'] } },
    ],
};

describe('remoteRoots', () => {
    test('lists native, header, cache, cli asset and dependency folders relative to the base, nested ones folded', () => {
        const roots = remoteRoots(config);

        expect([...roots.inputRoots].sort()).toEqual(['app/.crossbind', 'app/src/native', 'core/crossbind/src/assets', 'lib/dist', 'lib/src/native']);
        expect(roots.outputRoots).toEqual(['app/.crossbind']);
    });

    test('adds what a step only reads to the inputs, and what it reads and writes, like a crate, to both', () => {
        const roots = remoteRoots(config, { extraInputs: ['/w/core/embind-rust/adapters/web.cpp'], extraOutputs: ['/w/ports/x/crate'] });

        expect(roots.inputRoots).toEqual(expect.arrayContaining(['core/embind-rust/adapters/web.cpp', 'ports/x/crate']));
        expect(roots.outputRoots).toContain('ports/x/crate');
        expect(roots.outputRoots).not.toContain('core/embind-rust/adapters/web.cpp');
    });

    test('leaves out a folder outside the base, which a local docker run does not mount either', () => {
        // A port's base is its own package folder, while crossbind's assets live in the CLI package.
        const port = { ...config, paths: { ...config.paths, cli: '/elsewhere/crossbind/src' } };

        const roots = remoteRoots(port, { extraInputs: ['/elsewhere/include/x.h'], extraOutputs: ['/elsewhere/crate'] });

        expect([...roots.inputRoots].sort()).toEqual(['app/.crossbind', 'app/src/native', 'lib/dist', 'lib/src/native']);
        expect(roots.outputRoots).toEqual(['app/.crossbind']);
    });
});

describe('a file the command line names outside the configured folders', () => {
    test('travels with the package that holds it, since it may include its neighbours, unless a configured folder holds it', () => {
        const base = fs.mkdtempSync(path.join(os.tmpdir(), 'crossbind-pkg-'));
        ['package.json', 'core/embind-rust/package.json', 'core/embind-rust/adapters/web.cpp', 'core/embind-rust/include/x.h',
            'core/crossbind/package.json', 'core/crossbind/src/assets/cpp-runtime/browser.cpp', 'loose/a.cpp'].forEach((rel) => {
            fs.mkdirSync(path.dirname(path.join(base, rel)), { recursive: true });
            fs.writeFileSync(path.join(base, rel), 'x');
        });
        const local = { ...config, paths: { ...config.paths, base, native: [`${base}/app/src/native`], header: [], cache: `${base}/app/.crossbind`, output: `${base}/app/.crossbind`, cli: `${base}/core/crossbind/src` }, allDependencies: [] };

        const { inputRoots } = remoteRoots(local, {
            extraInputs: [`${base}/core/embind-rust/adapters/web.cpp`, `${base}/core/crossbind/src/assets/cpp-runtime/browser.cpp`, `${base}/loose/a.cpp`],
        });

        expect([...inputRoots].sort()).toEqual(['app/.crossbind', 'app/src/native', 'core/crossbind/src/assets', 'core/embind-rust', 'loose/a.cpp']);
        fs.rmSync(base, { recursive: true, force: true });
    });
});

describe('referencedPaths', () => {
    test('finds the existing paths below the base that a command line names, whatever flag carries them', () => {
        const base = fs.mkdtempSync(path.join(os.tmpdir(), 'crossbind-refs-'));
        ['adapters/web.cpp', 'include/x.h', 'data/proj.db'].forEach((rel) => {
            fs.mkdirSync(path.dirname(path.join(base, rel)), { recursive: true });
            fs.writeFileSync(path.join(base, rel), 'x');
        });

        const found = referencedPaths(base, [
            'em++', `${base}/adapters/web.cpp`, `-I${base}/include`, '--preload-file', `${base}/data/proj.db@/crossbind/proj.db`,
            `-o${base}/out/not-yet.js`, `-DPATH=${base}`, '/elsewhere/a.cpp',
        ]);

        expect(found.sort()).toEqual([`${base}/adapters/web.cpp`, `${base}/data/proj.db`, `${base}/include`]);
        fs.rmSync(base, { recursive: true, force: true });
    });
});

describe('a path with an @ in a folder name', () => {
    const PNPM = 'node_modules/.pnpm/@acme+page@1.0.0_crossbind@2.0.0/node_modules/@acme/page';
    const NPM = 'node_modules/@acme/page';
    const withPackage = (folder, check) => {
        const base = upath.normalize(fs.mkdtempSync(upath.join(os.tmpdir(), 'crossbind-at-')));
        ['package.json', 'page.cpp', 'data/proj.db'].forEach((rel) => {
            fs.mkdirSync(upath.dirname(upath.join(base, folder, rel)), { recursive: true });
            fs.writeFileSync(upath.join(base, folder, rel), 'x');
        });
        try {
            check(base);
        } finally {
            fs.rmSync(base, { recursive: true, force: true });
        }
    };

    test.each([['pnpm', PNPM], ['npm', NPM]])('is found whole in the layout of %s, in a preload too', (_, folder) => {
        withPackage(folder, (base) => {
            const found = referencedPaths(base, ['-c', `${base}/${folder}/page.cpp`, '--preload-file', `${base}/${folder}/data/proj.db@/crossbind/proj.db`]);

            expect(found.sort()).toEqual([`${base}/${folder}/data/proj.db`, `${base}/${folder}/page.cpp`]);
        });
    });

    test.each([['pnpm', PNPM], ['npm', NPM]])('sends the package alone in the layout of %s', (_, folder) => {
        withPackage(folder, (base) => {
            const project = { paths: { base, native: [], header: [], cache: `${base}/.crossbind`, output: `${base}/dist`, cli: '/elsewhere/src' }, allDependencies: [] };

            const { inputRoots } = remoteRoots(project, { extraInputs: referencedPaths(base, [`${base}/${folder}/page.cpp`]) });

            expect([...inputRoots].sort()).toEqual(['.crossbind', 'dist', folder]);
        });
    });

    test.each([['pnpm', PNPM], ['npm', NPM]])('never stands for the folder above it in the layout of %s when the file is not there yet', (_, folder) => {
        withPackage(folder, (base) => {
            expect(referencedPaths(base, [`-o${base}/${folder}/not-yet.o`])).toEqual([]);
        });
    });

    test('is not cut inside the base', () => {
        withPackage('node_modules/page', (parent) => {
            const base = `${parent}/node_modules/page@work`;
            fs.mkdirSync(base);

            expect(referencedPaths(base, [`-o${base}/not-yet.o`])).toEqual([]);
        });
    });
});

describe('baseMount', () => {
    test('maps the project base where a local docker run mounts it', () => {
        expect(baseMount(config)).toEqual({ host: '/w', container: '/tmp/crossbind/live', ...remoteRoots(config) });
    });
});

describe('remote inputs', () => {
    test('keeps JavaScript sources on the machine and cargo target folders on the runner', () => {
        expect(REMOTE_EXCLUDE_RULES.extensions).toEqual(expect.arrayContaining(['.js', '.mjs', '.cjs', '.ts', '.jsx', '.tsx']));
        expect(REMOTE_EXCLUDE_RULES.dirs).toEqual(expect.arrayContaining(['node_modules', '.git']));
        expect(REMOTE_EXCLUDE_RULES.serverOnly).toEqual({ names: ['target', 'target-mt'], marker: 'Cargo.toml', keep: ['*/release/*.a'] });
    });
});
