import { msg } from '../i18n/index.js';
import { PLATFORMS } from './platforms.js';

export { PLATFORMS, platformsOfTargets } from './platforms.js';

// What /extensions/ (pages/ExtensionsPage.jsx) narrows its rows by: a search, a group, the platforms a row runs on and
// whether `crossbind add` adds it. Node reads this file too (test/), so it holds no JSX.

// What a row is, as its card says beside its name.
export const ROLES = {
    library: msg('Library'),
    app: msg('App'),
    installer: msg('Installer'),
    publisher: msg('Publisher'),
    integration: msg('Integration'),
    language: msg('Programming language'),
    source: msg('Package source'),
    community: msg('Community'),
};

// The roles that work while a project builds, on no platform of their own.
export const BUILD_ROLES = ['integration', 'language', 'source'];

export const NO_FILTERS = Object.freeze({ query: '', group: 'all', category: '', platforms: [], install: [], sort: 'name' });

// Index localized copy and stable identifiers together. Keywords never define navigation.
export function searchText(row, lang, t) {
    const keywords = (row.keywords ?? []).filter((word) => word !== 'crossbind' && word !== 'crossbind-extension');
    const platforms = PLATFORMS.filter(({ id }) => row.platforms?.includes(id)).map(({ label }) => label);
    return [row.name, row.package, row.summary, row.place, row.category, t(ROLES[row.role]), ...platforms, ...keywords]
        .join(' ').toLocaleLowerCase(lang);
}

const installOf = (row) => (row.install ? 'add' : 'included');
const termsOf = (query, lang) => query.toLocaleLowerCase(lang).split(/\s+/).filter(Boolean);

const TESTS = {
    query: (filters, textOf, lang) => {
        const terms = termsOf(filters.query, lang);
        return (row) => terms.every((term) => textOf(row).includes(term));
    },
    group: (filters) => (row) => (filters.group === 'all' || row.group === filters.group)
        && (!filters.category || row.category === filters.category),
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
export function facetCounts(rows, filters, textOf, lang, groups, shown = filterRows(rows, filters, textOf, lang)) {
    const byGroup = filterRows(rows, filters, textOf, lang, 'group');
    const byInstall = filterRows(rows, filters, textOf, lang, 'install');
    const category = {};
    for (const row of byGroup) category[row.category] = (category[row.category] ?? 0) + 1;
    return {
        category,
        group: { all: byGroup.length, ...countBy(byGroup, groups, (row, group) => row.group === group) },
        platform: countBy(shown, PLATFORMS.map(({ id }) => id), (row, platform) => Boolean(row.platforms?.includes(platform))),
        install: countBy(byInstall, ['add', 'included'], (row, install) => installOf(row) === install),
    };
}

// By category, the rows keep the catalog's order; by name, the language's.
export const sortRows = (rows, sort, collator) => (sort === 'name' ? rows.toSorted((left, right) => collator.compare(left.name, right.name)) : rows);

// The group an address's #hash names, as the site's Extensions menu links them, or all of them.
export const groupOfHash = (hash, groups) => (groups.includes(hash.slice(1)) ? hash.slice(1) : 'all');

// A category identifies its parent. A legacy menu anchor overrides a previous category.
export function filtersOf(url, groups) {
    const params = url.searchParams;
    const ids = groups.map(({ id }) => id);
    const anchor = groupOfHash(url.hash, ids);
    const category = params.get('category');
    const parent = groups.find((group) => group.categories.some(({ id }) => id === category));
    const group = params.get('group');
    const choices = (key, allowed) => [...new Set((params.get(key) ?? '').split(',').filter((id) => allowed.includes(id)))];
    return {
        group: anchor !== 'all' ? anchor : parent?.id ?? (ids.includes(group) ? group : 'all'),
        category: anchor === 'all' && parent ? category : '',
        query: params.get('q') ?? '',
        platforms: choices('platform', PLATFORMS.map(({ id }) => id)),
        install: choices('install', ['add', 'included']),
        sort: params.get('sort') === 'category' ? 'category' : 'name',
    };
}

export function registryAddress(url, filters) {
    const params = new URLSearchParams(url.search);
    const fields = {
        group: !filters.category && filters.group !== 'all' ? filters.group : '',
        category: filters.category,
        platform: filters.platforms.join(','),
        install: filters.install.join(','),
        q: filters.query,
        sort: filters.sort === NO_FILTERS.sort ? '' : filters.sort,
    };
    for (const [key, value] of Object.entries(fields)) {
        if (value) params.set(key, value);
        else params.delete(key);
    }
    const query = params.toString().replaceAll('%2C', ',');
    return url.pathname + (query ? '?' + query : '');
}
