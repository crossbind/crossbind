import { spawnSync } from 'node:child_process';
import fs from 'node:fs';
import os from 'node:os';
import { pathToFileURL } from 'node:url';
import upath from 'upath';
import { describe, expect, test } from 'vitest';

// The app host's code takes crossbind's internals through one module, src/crossbind.js, which names each it takes.
const SOURCE = upath.join(import.meta.dirname, '..', '..', '..', 'extensions', 'app', 'src');
const SEAM = upath.join(SOURCE, 'crossbind.js');
const filesIn = (dir) => fs.readdirSync(dir, { withFileTypes: true })
    .flatMap((entry) => (entry.isDirectory() ? filesIn(upath.join(dir, entry.name)) : [upath.join(dir, entry.name)]));
const exportedNames = (source) => [...source.matchAll(/export\s*\{([^}]*)\}\s*from/g)]
    .flatMap(([, names]) => names.split(',').map((name) => name.trim().split(/\s+as\s+/).at(-1)).filter(Boolean));
const importedNames = (source) => [...source.matchAll(/import\s*\{([^}]*)\}\s*from\s*'(?:\.\.?\/)+crossbind\.js'/g)]
    .flatMap(([, names]) => names.split(',').map((name) => name.trim().split(/\s+as\s+/)[0]).filter(Boolean));

describe("the app host's seam to crossbind", () => {
    // Node links a module's exports as it loads, which a bundler's test runner does not: a name crossbind no longer
    // exports stops the load, as it would stop the host in a project.
    test('names only what crossbind exports, as Node links it in a project', () => {
        const project = fs.mkdtempSync(upath.join(os.tmpdir(), 'crossbind-host-seam-'));
        fs.writeFileSync(upath.join(project, 'package.json'), JSON.stringify({ name: 'demo', version: '1.0.0', type: 'module' }));
        try {
            const loaded = spawnSync(process.execPath, ['--input-type=module', '-e', 'console.log(Object.keys(await import(process.argv[1])).length);', pathToFileURL(SEAM).href], { cwd: project, encoding: 'utf8' });
            expect(loaded.stderr).toBe('');
            expect(Number(loaded.stdout)).toBe(exportedNames(fs.readFileSync(SEAM, 'utf8')).length);
        } finally {
            fs.rmSync(project, { recursive: true, force: true });
        }
    });

    test("the store entry links the app's binary inspection and privacy categories", async () => {
        const store = await import('../../../extensions/app/src/store.js');
        const checks = await import('../../../extensions/app/src/utils/requiredReasonApis.js');
        expect(store.unreasonedApis).toBe(checks.unreasonedImports);
        expect(store.privacyCategories.fileTimestamp).toBeDefined();
    });

    test("names what the host's code takes, and its code takes crossbind's through it alone", () => {
        const files = filesIn(SOURCE).filter((file) => file !== SEAM && file.endsWith('.js'));
        const sources = files.map((file) => fs.readFileSync(file, 'utf8'));
        const taken = new Set(sources.flatMap(importedNames));

        expect(exportedNames(fs.readFileSync(SEAM, 'utf8')).filter((name) => !taken.has(name))).toEqual([]);
        expect(files.filter((file, at) => /from\s*'crossbind[/']|import\(\s*'crossbind[/']/.test(sources[at]))).toEqual([]);
    });
});
