import assert from 'node:assert/strict';
import { test } from 'node:test';
import { NO_FILTERS, ROLES, facetCounts, filterRows, filtersOf, groupOfHash, platformsOfTargets, registryAddress, searchText, sortRows } from '../src/extensions/registry.js';
import { CATEGORY_GROUPS } from '../src/extensions/categories.js';
import frame from '../src/i18n/fr/ui.js';

const ROWS = [
    { id: 'sqlite3', name: 'SQLite', group: 'libraries', platforms: ['web', 'node', 'ios', 'android'], install: 'npx crossbind add @crossbind/extension-sqlite3' },
    { id: 'dialog', name: 'dialog', group: 'app', platforms: ['macos', 'ios', 'android'], install: null },
    { id: 'back', name: 'back', group: 'app', platforms: ['android'], install: null },
    { id: 'app-store', name: 'app-store', group: 'shipping', platforms: ['ios', 'macos'], install: 'npx crossbind add @crossbind/extension-app-store' },
    { id: 'vite', name: 'vite', group: 'tools', platforms: null, install: null },
];
const TEXT = {
    sqlite3: 'SQLite Embedded relational database Libraries Database',
    dialog: 'dialog Open and message dialogs App System',
    back: "back Android's Back App System",
    'app-store': 'app-store Uploads an iOS or a macOS app to App Store Connect Shipping Publishing',
    vite: "vite crossbind() in Vite's plugin list Tools Integrations",
};
const textOf = (row) => TEXT[row.id].toLowerCase();
const ids = (rows) => rows.map(({ id }) => id);
const filtered = (filters) => ids(filterRows(ROWS, { ...NO_FILTERS, ...filters }, textOf, 'en'));

test("a library's npm targets are the platforms it runs on: wasm on the web and Node.js, both Linux builds on Linux", () => {
    assert.deepEqual(platformsOfTargets(['linuxmusl', 'wasm', 'darwin', 'standalone-wasi', 'wasi', 'win32']), ['web', 'node', 'macos', 'linux', 'windows', 'wasi']);
    assert.deepEqual(platformsOfTargets(['standalone-napi']), ['node']);
    assert.deepEqual(platformsOfTargets([]), []);
});

test('with no filter every row shows, in its order', () => {
    assert.deepEqual(filtered({}), ids(ROWS));
});

test('a search finds the rows whose text holds every word of it, in any order and case', () => {
    assert.deepEqual(filtered({ query: 'DATABASE sql' }), ['sqlite3']);
    assert.deepEqual(filtered({ query: '  app  ' }), ['dialog', 'back', 'app-store']);
    assert.deepEqual(filtered({ query: 'sqlite android' }), []);
});

test('a search reads İ and I as the language writes them in lower case', () => {
    const rows = [{ id: 'i', name: 'İndir', group: 'app', platforms: [], install: null }];
    assert.deepEqual(ids(filterRows(rows, { ...NO_FILTERS, query: 'indir' }, (row) => row.name.toLocaleLowerCase('tr'), 'tr')), ['i']);
});

test('a group shows its rows alone', () => {
    assert.deepEqual(filtered({ group: 'app' }), ['dialog', 'back']);
    assert.deepEqual(filtered({ group: 'all' }), ids(ROWS));
});

test('platforms narrow to the rows that run on every one picked, which a build-time tool is on none of', () => {
    assert.deepEqual(filtered({ platforms: ['ios'] }), ['sqlite3', 'dialog', 'app-store']);
    assert.deepEqual(filtered({ platforms: ['ios', 'android'] }), ['sqlite3', 'dialog']);
});

test('install shows those added, those included, or both', () => {
    assert.deepEqual(filtered({ install: ['add'] }), ['sqlite3', 'app-store']);
    assert.deepEqual(filtered({ install: ['included'] }), ['dialog', 'back', 'vite']);
    assert.deepEqual(filtered({ install: ['add', 'included'] }), ids(ROWS));
});

test('the filters combine, each narrowing what the others leave', () => {
    assert.deepEqual(filtered({ query: 'app', group: 'app', platforms: ['android'], install: ['included'] }), ['dialog', 'back']);
});

test('each choice counts the rows picking it would show, with the other filters as they are', () => {
    const counts = facetCounts(ROWS, { ...NO_FILTERS, group: 'app', platforms: ['ios'] }, textOf, 'en', ['libraries', 'app', 'shipping', 'tools']);
    assert.deepEqual(counts.group, { all: 3, libraries: 1, app: 1, shipping: 1, tools: 0 });
    assert.deepEqual(counts.platform, { web: 0, node: 0, ios: 1, android: 1, macos: 1, linux: 0, windows: 0, wasi: 0 });
    assert.deepEqual(counts.install, { add: 0, included: 1 });
});

test('by name the rows sort as the language orders words; by category they keep their order', () => {
    const collator = new Intl.Collator('en');
    assert.deepEqual(ids(sortRows(ROWS, 'name', collator)), ['app-store', 'back', 'dialog', 'sqlite3', 'vite']);
    assert.deepEqual(ids(sortRows(ROWS, 'category', collator)), ids(ROWS));
});

test("an address's #group opens the registry on that group, any other on all of them", () => {
    const groups = ['libraries', 'app', 'shipping', 'tools'];
    assert.equal(groupOfHash('#tools', groups), 'tools');
    assert.equal(groupOfHash('#nothing', groups), 'all');
    assert.equal(groupOfHash('', groups), 'all');
});

const urlOf = (suffix) => new URL('/tr/extensions/' + suffix, 'https://crossbind.dev');
const restore = (suffix) => filtersOf(urlOf(suffix), CATEGORY_GROUPS);

test('a category deep link restores its parent, multiple filters and ordering without repeating the group', () => {
    const suffix = '?category=analytics&platform=ios,android&install=add&q=iki+kelime&sort=category';
    const filters = restore(suffix);
    assert.deepEqual(filters, { ...NO_FILTERS, group: 'services', category: 'analytics', platforms: ['ios', 'android'],
        install: ['add'], query: 'iki kelime', sort: 'category' });
    assert.equal(registryAddress(urlOf(''), filters), '/tr/extensions/' + suffix);
    assert.equal(registryAddress(urlOf(suffix), NO_FILTERS), '/tr/extensions/');
    assert.equal(restore('?group=app&category=analytics').group, 'services');
});

test('the rows sort by name unless the address asks for category, which alone it holds', () => {
    assert.equal(NO_FILTERS.sort, 'name');
    assert.equal(restore('').sort, 'name');
    assert.equal(restore('?sort=name').sort, 'name');
    assert.equal(restore('?sort=category').sort, 'category');
    assert.equal(registryAddress(urlOf('?sort=name'), NO_FILTERS), '/tr/extensions/');
    assert.equal(registryAddress(urlOf(''), { ...NO_FILTERS, sort: 'category' }), '/tr/extensions/?sort=category');
});

test('unknown values leave valid selections intact and menu anchors clear an old category', () => {
    assert.deepEqual(restore('?category=no&group=no&sort=no&platform=ios,other,ios&install=included,bad&q=a%26b'),
        { ...NO_FILTERS, platforms: ['ios'], install: ['included'], query: 'a&b' });
    const url = urlOf('?category=maps&platform=ios#libraries');
    const filters = filtersOf(url, CATEGORY_GROUPS);
    assert.deepEqual(filters, { ...NO_FILTERS, group: 'libraries', platforms: ['ios'] });
    assert.equal(registryAddress(url, filters), '/tr/extensions/?platform=ios&group=libraries');
});

test('sibling counts ignore both levels of navigation and respect search, platform and install', () => {
    const rows = [
        { id: 'a', group: 'services', category: 'maps', platforms: ['ios'], install: 'add' },
        { id: 'b', group: 'services', category: 'backend', platforms: ['ios'], install: 'add' },
        { id: 'c', group: 'services', category: 'backend', platforms: ['android'], install: 'add' },
        { id: 'd', group: 'app', category: 'system', platforms: ['ios'], install: 'add' },
        { id: 'e', group: 'app', category: 'system', platforms: ['ios'], install: null },
        { id: 'f', group: 'app', category: 'system', platforms: ['ios'], install: 'add' },
    ];
    const filters = restore('?category=maps&platform=ios&install=add&q=sdk');
    const text = (row) => row.id === 'f' ? 'other' : 'sdk';
    const counts = facetCounts(rows, filters, text, 'en', ['services', 'app']);
    assert.deepEqual(ids(filterRows(rows, filters, text, 'en')), ['a']);
    assert.deepEqual(counts.group, { all: 3, services: 2, app: 1 });
    assert.deepEqual(counts.category, { maps: 1, backend: 1, system: 1 });
    assert.equal(counts.platform.ios, 1);
});

test('search combines localized copy, stable category IDs and npm keywords', () => {
    const row = { id: 'auth', name: 'İndir', role: 'app', category: 'authentication', place: 'Servisler / Kimlik doğrulama',
        keywords: ['crossbind', 'crossbind-extension', 'login'], platforms: ['android'] };
    const text = searchText(row, 'tr', () => 'Uygulama');
    assert.ok(!text.includes('crossbind'));
    for (const query of ['auth', 'kimlik doğrulama', 'login Android', 'indir Uygulama']) {
        assert.equal(filterRows([row], { ...NO_FILTERS, query }, () => text, 'tr').length, 1);
    }
});

// A string has one translation. The language menu's "Language" is a spoken one: Langue, where C++ is a langage.
test("a role's name is not a string of the frame's, whose translation can mean something else", () => {
    assert.deepEqual(Object.values(ROLES).filter((name) => Object.hasOwn(frame, name)), []);
});
