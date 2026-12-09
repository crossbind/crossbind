import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { test } from 'node:test';
import {
    CATALOG_QUERY, openCatalog, queryCatalog, toTable,
} from '../src/live/sqlite.js';
import { SAMPLE_LIST } from '../../tooling/learn/src/sampleList.js';
import { CATEGORY_LABELS, PORTS } from '../src/ports/catalog.js';
import { DEMOS } from '../../scripts/site/build-example-demos.mjs';

const sampleFile = (name) => readFileSync(new URL(`../../tooling/learn/src/samples/sqlite/${name}`, import.meta.url), 'utf8');
const section = () => readFileSync(new URL('../src/sections/Libraries.jsx', import.meta.url), 'utf8');

// The names main.js imports from the library's header: the prebuilt module binds those and no others. The sample builds
// from npm, under the name the libraries were published as up to 2.0.0-beta.87.
const sampleImports = () => {
    const [, names] = sampleFile('main.js').match(/import \{([^}]*)\} from '@crossbind\/extension-sqlite3\/sqlite3\.h';/);
    return names.split(',').map((name) => name.trim()).filter(Boolean);
};

test("the home page's code prepares the query the live run prepares and imports only what the sample's module binds", () => {
    const page = section();
    const [, names] = page.match(/import \{([^}]*)\} from '@crossbind\/extension-sqlite3\/sqlite3\.h';/);
    const imported = names.split(',').map((name) => name.trim()).filter(Boolean);

    assert.ok(page.includes('sqlite3_prepare_v2(db, \\`${CATALOG_QUERY}\\`, -1, slot, null);'));
    assert.deepEqual(imported.filter((name) => !sampleImports().includes(name)), []);
    assert.match(page, /const DEMO_ID = 'sample-sqlite';/);
    assert.ok(DEMOS.some(({ id, kind }) => id === 'sample-sqlite' && kind === 'sample'));
});

test("the home page's code is a React component that shows the table, where the sample logs to the playground's console", () => {
    const page = section();
    const start = page.indexOf('const portApp = ');
    const code = page.slice(start, page.indexOf('}`;', start));

    assert.doesNotMatch(code, /console\.log|\bshow\(|document\./);
    assert.match(code, /export default function App\(\)/);
    assert.match(code, /<table>[\s\S]*rows\.map/);
    assert.match(sampleFile('main.js'), /console\.log/);
});

test("the sample calls the port's own header from JavaScript, with no C++ of its own", () => {
    assert.ok(sampleImports().includes('sqlite3_open'));
    assert.throws(() => sampleFile('native/database.h'), { code: 'ENOENT' });
});

test('the query the home page runs is the one the sample prepares', () => {
    assert.ok(sampleFile('main.js').includes(`sqlite3_prepare_v2(db, \`${CATALOG_QUERY}\`, -1, slot, null)`));
});

test("every call the home page makes on the module is one the sample imports, so the sample's module binds it", async () => {
    const used = new Set();
    const native = new Proxy({}, {
        get: (target, name) => {
            used.add(name);
            return async () => (name === 'readCString' ? '[]' : 0);
        },
    });

    await queryCatalog(native, await openCatalog(native, 'create table libraries (name text, category text);'));

    assert.deepEqual([...used].filter((name) => !sampleImports().includes(name)), []);
});

test("the sample's catalog.js holds the catalog's libraries and categories in the home page's order, so its query prints the same rows", () => {
    const rows = [...sampleFile('catalog.js').matchAll(/^\s*\('((?:[^']|'')*)', '((?:[^']|'')*)'\)[,;]$/gm)]
        .map(([, name, category]) => [name, category].map((text) => text.replaceAll("''", "'")));

    assert.deepEqual(rows, PORTS.map((port) => [port.name, CATEGORY_LABELS[port.category] ?? port.category]));
});

test('Try in Playground, a text link across the row from Run, opens that sample with the SQLite port; phones leave it out', () => {
    const page = section();
    const css = readFileSync(new URL('../src/styles.css', import.meta.url), 'utf8');

    assert.ok(SAMPLE_LIST.some(({ id, packages }) => id === 'sqlite' && packages.includes('port:sqlite3')));
    assert.match(page, /\?sample=sqlite`/);
    assert.match(page, /className="tap-target demo-try"[^>]*>\s*\{t\('Try in Playground →'\)\}\s*</);
    assert.doesNotMatch(page, /secondaryButtonStyle/);
    assert.match(css, /@media \(max-width: 860px\) \{[^@]*\.demo-try \{\s*display: none !important;/);
});

test("a home section's code wraps a long line rather than scrolling sideways", () => {
    const page = readFileSync(new URL('../src/components/PromptShowcase.jsx', import.meta.url), 'utf8');
    const turbo = readFileSync(new URL('../src/components/turbo.jsx', import.meta.url), 'utf8');
    const start = turbo.indexOf('export function WrappedCode');
    const wrapped = turbo.slice(start, turbo.indexOf('\nexport ', start + 1));

    assert.match(page, /<WrappedCode code=/);
    assert.match(wrapped, /whiteSpace: 'pre-wrap'/);
    assert.doesNotMatch(page, /whiteSpace: 'pre'(?!-)/);
});

test('keeps the column order the query asked for and blanks a null', () => {
    const table = toTable('[{"category":"geo","libraries":4,"names":null}]');

    assert.deepEqual(table.columns, ['category', 'libraries', 'names']);
    assert.deepEqual(table.rows, [['geo', '4', '']]);
});

test('reports no columns for an empty result', () => {
    assert.deepEqual(toTable('[]'), { columns: [], rows: [] });
});
