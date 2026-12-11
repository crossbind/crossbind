import { msg } from '../i18n/index.js';

// What /extensions/ (pages/ExtensionsPage.jsx) narrows its rows by: a search, a group, the platforms a row runs on and
// whether `crossbind add` adds it. Node reads this file too (test/), so it holds no JSX.

// The platforms a row runs on, in the filter's order. An extension's are an app's (scripts/site/build-extension-pages.mjs).
export const PLATFORMS = [
    { id: 'web', label: 'Web' },
    { id: 'node', label: 'Node.js' },
    { id: 'ios', label: 'iOS' },
    { id: 'android', label: 'Android' },
    { id: 'macos', label: 'macOS' },
    { id: 'linux', label: 'Linux' },
    { id: 'windows', label: 'Windows' },
    { id: 'wasi', label: 'WASI' },
];

// A library's npm targets, by the platforms each runs on; a target that is a command-line tool is on none.
const TARGET_PLATFORMS = {
    wasm: ['web', 'node'],
    'standalone-napi': ['node'],
    ios: ['ios'],
    android: ['android'],
    darwin: ['macos'],
    linux: ['linux'],
    linuxmusl: ['linux'],
    win32: ['windows'],
    wasi: ['wasi'],
};

export const platformsOfTargets = (targets) =>
    PLATFORMS.map(({ id }) => id).filter((id) => targets.some((target) => TARGET_PLATFORMS[target]?.includes(id)));

// What a row is, as its card says beside its name.
export const ROLES = {
    library: msg('Library'),
    app: msg('App'),
    installer: msg('Installer'),
    publisher: msg('Publisher'),
    integration: msg('Integration'),
    language: msg('Language'),
    source: msg('Package source'),
    community: msg('Community'),
};

// The roles that work while a project builds, on no platform of their own.
export const BUILD_ROLES = ['integration', 'language', 'source'];

export const NO_FILTERS = Object.freeze({ query: '', group: 'all', platforms: [], install: [] });

const installOf = (row) => (row.install ? 'add' : 'included');
const termsOf = (query, lang) => query.toLocaleLowerCase(lang).split(/\s+/).filter(Boolean);

const TESTS = {
    query: (filters, textOf, lang) => {
        const terms = termsOf(filters.query, lang);
        return (row) => {
            const text = textOf(row).toLocaleLowerCase(lang);
            return terms.every((term) => text.includes(term));
        };
    },
    group: (filters) => (row) => filters.group === 'all' || row.group === filters.group,
    platforms: (filters) => (row) => filters.platforms.every((platform) => row.platforms?.includes(platform)),
    install: (filters) => (row) => filters.install.length === 0 || filters.install.includes(installOf(row)),
};

// The rows every filter but `except` keeps, in their order.
export function filterRows(rows, filters, textOf, lang, except = null) {
    const tests = Object.entries(TESTS)
        .filter(([name]) => name !== except)
        .map(([, make]) => make(filters, textOf, lang));
    return rows.filter((row) => tests.every((keeps) => keeps(row)));
}

const countBy = (rows, keys, matches) => Object.fromEntries(keys.map((key) => [key, rows.filter((row) => matches(row, key)).length]));

// What each choice of a filter would show, with the others as they are: a group's rows, a platform's with those already
// picked, an install's of either kind.
export function facetCounts(rows, filters, textOf, lang, groups) {
    const byGroup = filterRows(rows, filters, textOf, lang, 'group');
    const byPlatform = filterRows(rows, filters, textOf, lang);
    const byInstall = filterRows(rows, filters, textOf, lang, 'install');
    return {
        group: { all: byGroup.length, ...countBy(byGroup, groups, (row, group) => row.group === group) },
        platform: countBy(byPlatform, PLATFORMS.map(({ id }) => id), (row, platform) => Boolean(row.platforms?.includes(platform))),
        install: countBy(byInstall, ['add', 'included'], (row, install) => installOf(row) === install),
    };
}

// By category, the rows keep the catalog's order; by name, the language's.
export const sortRows = (rows, sort, collator) => (sort === 'name' ? rows.toSorted((left, right) => collator.compare(left.name, right.name)) : rows);

// The group an address's #hash names, as the site's Extensions menu links them, or all of them.
export const groupOfHash = (hash, groups) => (groups.includes(hash.slice(1)) ? hash.slice(1) : 'all');
