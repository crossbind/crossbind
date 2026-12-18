import {
    describe, test, expect, beforeAll, afterAll,
} from 'vitest';
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import upath from 'upath';
import familyManifestOf from '../src/utils/familyManifest.js';

// A variant package resolving its family through node_modules, the layout the engine sees.
let work;
let variantDir;

beforeAll(() => {
    work = fs.mkdtempSync(path.join(os.tmpdir(), 'crossbind-family-manifest-'));
    variantDir = path.join(work, 'demo-wasi');
    const familyDir = path.join(variantDir, 'node_modules/@demo/family');
    fs.mkdirSync(familyDir, { recursive: true });
    fs.writeFileSync(path.join(variantDir, 'package.json'), JSON.stringify({ name: '@demo/family-wasi' }));
    fs.writeFileSync(path.join(familyDir, 'package.json'), JSON.stringify({
        name: '@demo/family', version: '1.2.3', nativeVersion: '9.9.9',
    }));
});

afterAll(() => {
    fs.rmSync(work, { recursive: true, force: true });
});

describe('familyManifestOf', () => {
    test('resolves the family manifest and its directory', () => {
        const family = familyManifestOf({
            general: { alias: { package: '@demo/family' } },
            paths: { project: variantDir },
        });
        expect(family.manifest.name).toBe('@demo/family');
        expect(family.manifest.version).toBe('1.2.3');
        // macOS tmpdir is a symlink (/var -> /private/var); compare the resolved paths.
        expect(fs.realpathSync(family.dir)).toBe(fs.realpathSync(path.join(variantDir, 'node_modules/@demo/family')));
    });

    test('returns null when the node declares no family alias', () => {
        expect(familyManifestOf({ paths: { project: variantDir } })).toBeNull();
    });

    test('returns null when the node has no project path', () => {
        expect(familyManifestOf({ general: { alias: { package: '@demo/family' } } })).toBeNull();
    });

    test('reads a family whose exports leave out its package.json, and a package that is its own family where it is', () => {
        const familyDir = upath.join(work, 'closed/node_modules/@demo/closed');
        const linkedDir = upath.join(work, 'linked');
        fs.mkdirSync(familyDir, { recursive: true });
        fs.mkdirSync(linkedDir);
        fs.writeFileSync(upath.join(work, 'closed/package.json'), JSON.stringify({ name: '@demo/closed-wasm' }));
        fs.writeFileSync(upath.join(familyDir, 'package.json'), JSON.stringify({ name: '@demo/closed', exports: { '.': './index.js' } }));
        fs.writeFileSync(upath.join(linkedDir, 'package.json'), JSON.stringify({ name: '@demo/linked' }));
        const nodeOf = (project, family) => ({
            general: { alias: { package: family } }, paths: { project }, package: JSON.parse(fs.readFileSync(upath.join(project, 'package.json'), 'utf8')),
        });

        const found = [
            familyManifestOf(nodeOf(upath.join(work, 'closed'), '@demo/closed')),
            familyManifestOf(nodeOf(familyDir, '@demo/closed')),
            familyManifestOf(nodeOf(linkedDir, '@demo/linked')),
        ];

        expect(found.map((family) => [family?.manifest.name, family && fs.realpathSync(family.dir)])).toEqual([
            ['@demo/closed', fs.realpathSync(familyDir)], ['@demo/closed', fs.realpathSync(familyDir)], ['@demo/linked', fs.realpathSync(linkedDir)],
        ]);
    });

    // The extracted source sits beside the family's real folder, as a workspace links it into node_modules.
    test('gives the real folder of a family that node_modules links to', () => {
        const realDir = upath.join(work, 'workspace/demo/base');
        const project = upath.join(work, 'app');
        fs.mkdirSync(realDir, { recursive: true });
        fs.mkdirSync(upath.join(project, 'node_modules/@demo'), { recursive: true });
        fs.writeFileSync(upath.join(realDir, 'package.json'), JSON.stringify({ name: '@demo/base' }));
        fs.writeFileSync(upath.join(project, 'package.json'), JSON.stringify({ name: '@demo/base-wasm' }));
        fs.symlinkSync(realDir, upath.join(project, 'node_modules/@demo/base'), 'junction');

        const family = familyManifestOf({ general: { alias: { package: '@demo/base' } }, paths: { project }, package: { name: '@demo/base-wasm' } });

        expect(family.dir).toBe(fs.realpathSync(realDir));
    });

    test('returns null when the family package is not installed', () => {
        expect(familyManifestOf({
            general: { alias: { package: '@demo/absent' } },
            paths: { project: variantDir },
        })).toBeNull();
    });
});
