import { describe, test, expect } from 'vitest';
import {
    mergeLicenseRows, isCopyleft, validateSpdx, formatNoticesMarkdown, formatCycloneDxSbom,
} from '../src/utils/licenseReport.js';

describe('validateSpdx', () => {
    test.each([
        'MIT',
        'LGPL-2.1-or-later',
        'curl',
        'libtiff',
        'blessing',
        '(IJG AND BSD-3-Clause AND Zlib)',
        'MPL-1.1 OR GPL-2.0-or-later OR LGPL-2.1-or-later',
    ])('accepts valid SPDX "%s"', (expression) => {
        expect(validateSpdx(expression).isValid).toBe(true);
    });

    test.each(['LGPL', 'Public Domain', 'MPL tri-license', ''])('rejects invalid "%s"', (expression) => {
        expect(validateSpdx(expression).isValid).toBe(false);
    });

    test('reports a missing field', () => {
        const result = validateSpdx(undefined);

        expect(result.isValid).toBe(false);
        expect(result.error).toMatch(/missing/i);
    });
});

describe('isCopyleft', () => {
    test.each(['LGPL-2.1-or-later', 'GPL-3.0-only', 'MPL-1.1 OR GPL-2.0-or-later OR LGPL-2.1-or-later', 'EPL-2.0'])(
        'flags %s',
        (expression) => expect(isCopyleft(expression)).toBe(true),
    );

    test.each(['MIT', 'Apache-2.0', 'Zlib', 'blessing', 'BSD-3-Clause', undefined])(
        'does not flag %s',
        (expression) => expect(isCopyleft(expression)).toBe(false),
    );
});

describe('formatNoticesMarkdown', () => {
    const row = (overrides = {}) => ({
        name: 'z',
        npmName: '@crossbind/extension-zlib-wasm',
        version: '2.0.0',
        nativeVersion: '1.3.2',
        license: 'Zlib',
        sourceUrl: 'https://zlib.net/zlib-1.3.2.tar.gz',
        licenseText: 'zlib License text here',
        isCopyleft: false,
        ...overrides,
    });

    test('states what it is without internal names', () => {
        const markdown = formatNoticesMarkdown([row()]);

        expect(markdown).not.toContain('contract');
        expect(markdown).toContain('not legal advice');
    });

    test('tells how to build the module again when it links an LGPL library', () => {
        const meta = {
            name: '@gdal3.js/standalone-wasm', version: '3.0.0', repository: 'https://github.com/bugra9/gdal3.js.git', projectPath: 'packages/standalone-wasm', sourceTag: 'v{version}',
        };
        const markdown = formatNoticesMarkdown([row(), row({ name: 'geos', license: 'LGPL-2.1-only', isCopyleft: true })], meta);

        expect(markdown).toContain('## Relinking the LGPL libraries');
        expect(markdown).toContain('This module links geos statically');
        expect(markdown).toContain('https://github.com/bugra9/gdal3.js/tree/v3.0.0');
        expect(markdown).toContain('packages/standalone-wasm/dist');
    });

    test('adds no relinking steps without an LGPL library or without the package that publishes the module', () => {
        expect(formatNoticesMarkdown([row()], { name: 'x', version: '1', repository: 'https://example.org/x.git', projectPath: 'x' })).not.toContain('Relinking');
        expect(formatNoticesMarkdown([row({ name: 'geos', license: 'LGPL-2.1-only' })])).not.toContain('Relinking');
    });

    test('renders a section per dependency, sorted by name, with metadata', () => {
        const markdown = formatNoticesMarkdown([row({ name: 'z' }), row({ name: 'geos', license: 'LGPL-2.1-or-later', isCopyleft: true })]);

        expect(markdown.indexOf('## geos')).toBeLessThan(markdown.indexOf('## z'));
        expect(markdown).toContain('LGPL-2.1-or-later');
        expect(markdown).toContain('@crossbind/extension-zlib-wasm@2.0.0');
        expect(markdown).toContain('native version: 1.3.2');
        expect(markdown).toContain('https://zlib.net/zlib-1.3.2.tar.gz');
        expect(markdown).toContain('zlib License text here');
    });

    test('tolerates missing fields', () => {
        const markdown = formatNoticesMarkdown([row({ license: null, sourceUrl: null, licenseText: null, nativeVersion: null })]);

        expect(markdown).toContain('## z');
        expect(markdown).not.toContain('null');
    });

    test('renders sha256, election and notes when present', () => {
        const markdown = formatNoticesMarkdown([row({
            sha256: 'abc123',
            licenseDeclared: 'BSD-3-Clause OR GPL-2.0-only',
            licenseSelected: 'BSD-3-Clause',
            licenseNotes: 'library only',
            license: 'BSD-3-Clause',
        })]);

        expect(markdown).toContain('(sha256: abc123)');
        expect(markdown).toContain('license election: BSD-3-Clause (declared: BSD-3-Clause OR GPL-2.0-only)');
        expect(markdown).toContain('note: library only');
    });

    test('flags OR expressions without an election', () => {
        const markdown = formatNoticesMarkdown([row({ license: 'MPL-1.1 OR GPL-2.0-or-later', licenseSelected: null })]);

        expect(markdown).toContain('no license election recorded');
    });

    test('a license text with a fence of its own stays inside its block', () => {
        const markdown = formatNoticesMarkdown([row({ licenseText: 'text\n```\n## Injected section\n```' })]);

        expect(markdown).toContain('````\ntext\n```\n## Injected section\n```\n````');
    });
});

describe('formatCycloneDxSbom', () => {
    const row = (overrides = {}) => ({
        name: 'z',
        nativeVersion: '1.3.2',
        license: 'Zlib',
        sha256: 'abc123',
        sourceUrl: 'https://zlib.net/zlib-1.3.2.tar.gz',
        ...overrides,
    });

    test('names a component by its upstream identity, with its CPE and the package version when no native one is known', () => {
        const sbom = JSON.parse(formatCycloneDxSbom([
            row({ name: 'zlib', cpe: 'cpe:2.3:a:zlib:zlib:1.3.2:*:*:*:*:*:*:*' }),
            row({ name: 'gdal3js', nativeVersion: null, version: '3.0.0-beta.10', license: 'MIT' }),
        ]));
        const byName = Object.fromEntries(sbom.components.map((component) => [component.name, component]));

        expect(byName.zlib).toMatchObject({ purl: 'pkg:generic/zlib@1.3.2', cpe: 'cpe:2.3:a:zlib:zlib:1.3.2:*:*:*:*:*:*:*' });
        expect(byName.gdal3js).toMatchObject({ version: '3.0.0-beta.10', purl: 'pkg:generic/gdal3js@3.0.0-beta.10' });
        expect(byName.gdal3js.cpe).toBeUndefined();
    });

    test('emits deterministic CycloneDX with purl, hash, license expression', () => {
        const sbom = JSON.parse(formatCycloneDxSbom([row()], { name: '@crossbind/extension-zlib-wasi', version: '2.0.0' }));

        expect(sbom.bomFormat).toBe('CycloneDX');
        expect(sbom.metadata.component.name).toBe('@crossbind/extension-zlib-wasi');
        expect(sbom.metadata.timestamp).toBeUndefined();
        expect(sbom.serialNumber).toBeUndefined();
        const [component] = sbom.components;
        expect(component.purl).toBe('pkg:generic/z@1.3.2');
        expect(component.licenses).toEqual([{ expression: 'Zlib' }]);
        expect(component.hashes).toEqual([{ alg: 'SHA-256', content: 'abc123' }]);
    });

    test('sorts components and tolerates missing fields', () => {
        const sbom = JSON.parse(formatCycloneDxSbom([
            row({ name: 'z' }),
            row({ name: 'geos', sha256: null, sourceUrl: null, nativeVersion: null, license: null }),
        ], {}));

        expect(sbom.components.map((c) => c.name)).toEqual(['geos', 'z']);
        expect(sbom.components[0].hashes).toBeUndefined();
        expect(sbom.components[0].purl).toBeUndefined();
    });

    test('a row that knows its package URL keeps it', () => {
        const sbom = JSON.parse(formatCycloneDxSbom([row({ name: 'zlib', purl: 'pkg:conan/zlib@1.3.2' })], {}));

        expect(sbom.components[0].purl).toBe('pkg:conan/zlib@1.3.2');
    });
});

test('shared components keep their notes once and only partial rows name platforms', () => {
    const common = { name: 'crossbind', version: '1', license: 'MIT', licenseText: 'common license' };
    const other = { name: 'helper', nativeVersion: '2', license: 'MIT' };
    const rows = mergeLicenseRows([
        { platform: 'wasm', rows: [{ ...common, licenseNotes: 'wasm bindings' }, other] },
        { platform: 'macos', rows: [{ ...common, licenseNotes: 'addon' }, { ...other, nativeVersion: '3' }] },
        { platform: 'macos', rows: [{ ...common, licenseNotes: 'addon' }] },
    ]);
    expect(rows).toEqual([
        { ...common, licenseNotes: 'wasm bindings\naddon' },
        { ...other, platforms: ['wasm'] },
        { ...other, nativeVersion: '3', platforms: ['macos'] },
    ]);
    const notices = formatNoticesMarkdown(rows);
    expect(notices.match(/common license/g)).toHaveLength(1);
    expect(notices).toContain('platforms: macos');
    const { components } = JSON.parse(formatCycloneDxSbom(rows));
    expect(components).toHaveLength(3);
    expect(components.find(({ version }) => version === '2').properties).toContainEqual({ name: 'crossbind:platforms', value: 'wasm' });
});
