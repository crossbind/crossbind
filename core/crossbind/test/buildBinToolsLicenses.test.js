import {
    describe, test, expect, vi, beforeEach, afterEach,
} from 'vitest';
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import upath from 'upath';

const holder = { config: null };
vi.mock('../src/state/index.js', () => ({
    default: {
        get config() { return holder.config; },
        targets: [],
    },
}));

const TARGET = { path: 'wasi-wasm32-st-release', platform: 'wasi' };
vi.mock('../src/actions/target.js', () => ({ getBuildTargets: () => [TARGET] }));

// A wasi binary links the toolchain runtime beyond its own package, which only the platform's rows carry.
const ROWS = [
    { name: 'demo', license: 'BSD-3-Clause', nativeVersion: '1.0.0', licenseText: 'demo license' },
    { name: 'wasi-libc', license: 'Apache-2.0 WITH LLVM-exception', licenseText: 'wasi-libc license' },
];
const listed = { rows: ROWS };
vi.mock('../src/actions/licenses.js', () => ({ default: vi.fn(async (platform) => (platform === 'wasi' ? listed.rows : listed.rows.slice(0, 1))) }));
vi.mock('../src/utils/provenance.js', () => ({ default: (target) => ({ sbom: `dist/prebuilt/${target.path}/sbom.cdx.json` }) }));

const { default: buildBinTools } = await import('../src/actions/buildBinTools.js');

const NAME = '@crossbind/extension-demo-standalone-wasi';
let dir;

beforeEach(() => {
    listed.rows = ROWS;
    dir = fs.realpathSync(fs.mkdtempSync(path.join(os.tmpdir(), 'crossbind-bin-licenses-')));
    fs.writeFileSync(path.join(dir, 'package.json'), `${JSON.stringify({ name: NAME, version: '1.0.0' }, null, 4)}\n`);
    fs.mkdirSync(path.join(dir, 'dist', 'prebuilt', TARGET.path), { recursive: true });
    holder.config = {
        package: { name: NAME, version: '1.0.0' },
        build: { bin: { tools: { demo: { kind: 'binary', publish: true } }, commands: false } },
        paths: { project: dir, output: upath.join(dir, 'dist'), base: upath.dirname(dir) },
    };
});

afterEach(() => {
    fs.rmSync(dir, { recursive: true, force: true });
});

describe('a wasi bin build derives its license files from one set of rows', () => {
    test('the SBOM and the notices beside the binary list what the platform links in, as the LICENSE does', async () => {
        await buildBinTools({});
        const prebuilt = path.join(dir, 'dist', 'prebuilt', TARGET.path);
        const sbom = JSON.parse(fs.readFileSync(path.join(prebuilt, 'sbom.cdx.json'), 'utf8'));
        expect(sbom.metadata.component).toEqual({ type: 'library', name: NAME, version: '1.0.0' });
        expect(sbom.components.map((component) => component.name)).toEqual(['demo', 'wasi-libc']);
        expect(fs.readFileSync(path.join(prebuilt, 'THIRD-PARTY-LICENSES.md'), 'utf8')).toContain('## wasi-libc');
        expect(fs.readFileSync(path.join(dir, 'LICENSE'), 'utf8')).toContain('## wasi-libc');
        expect(fs.readFileSync(upath.join(dir, 'LICENSE'), 'utf8')).not.toContain('Relinking');
    });

    test('a binary that links an LGPL library says, in its LICENSE and its notices, how to build it again with a modified one', async () => {
        listed.rows = [...ROWS, { name: 'geos', license: 'LGPL-2.1-only', nativeVersion: '3.14.1', licenseText: 'geos license' }];
        holder.config = {
            ...holder.config,
            package: { ...holder.config.package, repository: 'https://github.com/crossbind/crossbind.git' },
        };

        await buildBinTools({});

        const prebuilt = upath.join(dir, 'dist', 'prebuilt', TARGET.path);
        for (const text of [fs.readFileSync(upath.join(dir, 'LICENSE'), 'utf8'), fs.readFileSync(upath.join(prebuilt, 'THIRD-PARTY-LICENSES.md'), 'utf8')]) {
            expect(text).toContain('## Relinking the LGPL libraries');
            expect(text).toContain('This command links geos statically');
            expect(text).toContain(`https://github.com/crossbind/crossbind/tree/${NAME}@1.0.0`);
            expect(text).toContain(`pnpm --dir ${upath.basename(dir)} build`);
            expect(text).toContain(`The build writes the command's files in ${upath.basename(dir)}/dist`);
        }
    });
});
