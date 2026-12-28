import assert from 'node:assert/strict';
import { existsSync, readdirSync, readFileSync } from 'node:fs';
import { test } from 'node:test';
import GUIDE_PAGE, { ANATOMY, REACH } from '../src/guide/pages/using-extensions.js';
import { CATEGORY_GROUPS, CATEGORY_IDS } from '../src/extensions/categories.js';
import {
    EXTENSION_GROUP_LINKS, FEATURED_LIBRARIES, FEATURED_TOOLS, OTHER_LIBRARY_COUNT,
} from '../src/extensions/menu.js';
import CATALOG, {
    CATALOG_GROUPS, catalogEntryOf, COMMUNITY_ROWS, EXTENSION_PAGES, EXTENSION_ROWS,
} from '../src/pages/extensions.js';
import packagesCatalog from '../generated/packages-catalog.js';
import { filtersOf, platformsOfTargets } from '../src/extensions/registry.js';
import packaging from '../src/reference/pages/extension-api/packaging.js';
import { pageDocument } from '../src/llms/documents.js';
import { PORTS } from '../src/ports/catalog.js';
import { LIBRARY_ROWS, PORT_PAGES } from '../src/ports/pages.js';
import { RELEASE } from '../src/release.js';
import { REFERENCE_PAGES } from '../src/reference/nav.js';
import { findSitePage } from '../src/site-pages.js';

const ROOT = new URL('../../', import.meta.url);
const read = (file) => readFileSync(new URL(file, ROOT), 'utf8');
// The contract: the reference's Extension API pages.
const CONTRACT = REFERENCE_PAGES.filter(({ href }) => href.startsWith('/reference/extension-api/')).map((page) => pageDocument(page).markdown).join('\n');
const NATIVE_API = read('extensions/app/cpp/include/crossbind/extension.h');
const manifestOf = (name) => JSON.parse(read(`extensions/${name}/package.json`));
const dependenciesOf = (folder) => Object.keys(JSON.parse(read(`${folder}/package.json`)).dependencies);
// What an app has by having the host, and what every project has by having crossbind.
const broughtDependencies = [...dependenciesOf('extensions/app'), ...dependenciesOf('core/crossbind')];
// Internal tools have no catalog category. A public extension can give its descriptor any filename.
const PACKAGES = readdirSync(new URL('extensions/', ROOT))
    .filter(name => existsSync(new URL(`extensions/${name}/package.json`, ROOT)))
    .filter(name => !manifestOf(name).private && manifestOf(name).crossbind?.category);
const ROWS = EXTENSION_ROWS;
const rowsOf = (category) => ROWS.filter((row) => row.category === category).map(({ id }) => id);

test('the catalog and the guide page are pages of the site, each linking to the other', () => {
    assert.equal(findSitePage(CATALOG.href), CATALOG);
    assert.ok(findSitePage('/guide/using-extensions/'));
    assert.ok(CATALOG.blocks.some(({ text }) => text?.includes('(/guide/using-extensions/)')));
    assert.match(GUIDE_PAGE.lede, /\(\/extensions\/\)/);
});

test("the site's bar opens each catalog group from its Extensions menu, before the playground", () => {
    assert.match(read('landing/src/components/Nav.jsx'), /\{ id: 'extensions', label: msg\('Extensions'\), prefix: '\/extensions', Menu: ExtensionsMenu \},\n\s+\{ id: 'playground'/);
    assert.deepEqual(EXTENSION_GROUP_LINKS.map(({ href }) => href), CATEGORY_GROUPS.map(({ id }) => `/extensions/#${id}`));
    for (const { href, id } of EXTENSION_GROUP_LINKS) {
        assert.equal(filtersOf(new URL(href, 'https://crossbind.dev'), CATALOG_GROUPS).group, id);
    }
    assert.deepEqual(CATALOG_GROUPS.map(({ id }) => id).filter((id) => id !== 'other'), CATEGORY_GROUPS.map(({ id }) => id));
});

test("the Extensions menu's lines name libraries and tools the catalog has, and count the rest of its libraries", () => {
    const libraries = LIBRARY_ROWS.map(({ id }) => id);
    assert.deepEqual(FEATURED_LIBRARIES.filter((id) => !libraries.includes(id)), []);
    assert.equal(OTHER_LIBRARY_COUNT, LIBRARY_ROWS.length - FEATURED_LIBRARIES.length);
    const tools = CATEGORY_GROUPS.find(({ id }) => id === 'tools').categories.flatMap(({ id }) => rowsOf(id));
    assert.deepEqual(FEATURED_TOOLS.map(({ id }) => id).filter((id) => !tools.includes(id)), []);
});

test("every package of the repository has one row, which opens the extension's own page, with its package's source", () => {
    assert.deepEqual(ROWS.map(({ id }) => id).toSorted(), PACKAGES.toSorted());
    for (const { id, href } of ROWS) {
        const page = findSitePage(href);
        assert.ok(EXTENSION_PAGES.includes(page), `${id}: ${href} is no extension's page`);
        assert.equal(page.title, id);
        assert.deepEqual(page.links.find(({ label }) => label === 'Source').href, manifestOf(id).homepage);
        assert.ok(page.blocks.some(({ type }) => type === 'h2'), `${id}'s page has no section`);
    }
});

test('each optional output, platform and device packager links to its own configuration section', () => {
    const config = findSitePage('/reference/config/crossbind-config/');
    for (const { id, href, keywords, isAdded, category, role } of ROWS) {
        const devicePackager = category === 'integrations' && role === 'installer';
        if (!isAdded || !(keywords.includes('output') || keywords.includes('platform') || devicePackager)) continue;
        const target = `${config.href}#${id}`;
        assert.ok(config.blocks.some((block) => block.id === id), `missing section ${target}`);
        assert.ok(findSitePage(href).blocks.some(({ text }) => text?.includes(`](${target})`)), `${href} must link to ${target}`);
    }
});

test('device and game engine targets are optional build integrations with searchable platform or output keywords', () => {
    const platforms = ['tvos', 'visionos', 'watchos'];
    const outputs = ['android-tv', 'wear-os', 'unity', 'unreal', 'defold', 'cocos'];
    for (const id of [...platforms, ...outputs]) {
        const row = ROWS.find((entry) => entry.id === id);
        assert.equal(row.category, 'integrations', id);
        assert.equal(row.role, 'integration', id);
        assert.equal(row.platforms, null, id);
        assert.equal(row.isAdded, true, id);
        assert.ok(row.keywords.includes(id), id);
        assert.ok(row.keywords.includes(outputs.includes(id) ? 'output' : 'platform'), id);
    }
});

test('the Steam Deck integration appears as an optional Linux installer', () => {
    const row = ROWS.find(({ id }) => id === 'steam-deck');
    assert.equal(row.category, 'integrations');
    assert.equal(row.role, 'installer');
    assert.deepEqual(row.platforms, ['linux']);
    assert.equal(row.isAdded, true);
    assert.ok(row.keywords.includes('steam-deck'));
    assert.ok(row.keywords.includes('installer'));
});

test('a row is one line of what the extension is, as a library\'s is', () => {
    for (const { id, summary } of ROWS) {
        assert.ok(summary.length <= 110, `${id} is too long for its row`);
        assert.doesNotMatch(summary, /\.$/, id);
    }
});

test('a row says to add its extension exactly where neither the host nor crossbind brings it', () => {
    for (const { id, isAdded, shown } of ROWS) {
        assert.equal(isAdded, !broughtDependencies.includes(manifestOf(id).name), id);
        assert.equal(shown.includes('`crossbind add`'), isAdded, id);
    }
});

// What a row of /extensions/ shows beside its summary, from its package and its extension, never written by hand.
const addLine = (name) => `npx crossbind add ${name}${RELEASE.distTagSuffix}`;
const servedVersion = (name) => packagesCatalog.packages.find((entry) => entry.name === name)?.version ?? null;

test("an extension's row is what its extension is, where it works and the version npm serves, which `crossbind add` adds where it takes it", () => {
    for (const row of ROWS) {
        const { extension } = EXTENSION_PAGES.find(({ slug }) => slug === row.id);
        const manifest = manifestOf(row.id);
        assert.deepEqual(
            { role: row.role, platforms: row.platforms, includedBy: row.includedBy, package: row.package, license: row.license, version: row.version },
            { role: extension.role, platforms: extension.platforms, includedBy: extension.includedBy, package: manifest.name, license: manifest.license, version: servedVersion(manifest.name) },
            row.id,
        );
        assert.equal(row.install, row.isAdded && row.version ? addLine(row.package) : null, row.id);
        assert.equal(row.includedBy === null, row.isAdded, row.id);
    }
});

test("a library's row runs on the platforms of the targets npm serves, and adds it as its page does", () => {
    for (const row of LIBRARY_ROWS) {
        const port = PORTS.find(({ family }) => family === row.id);
        const served = port.targets.filter(({ published }) => published).map(({ target }) => target);
        assert.deepEqual(
            { role: row.role, package: row.package, platforms: row.platforms, install: row.install },
            { role: 'library', package: port.npm, platforms: platformsOfTargets(served), install: port.published ? addLine(port.npm) : null },
            row.id,
        );
    }
});

test("a community package's row adds it by its name, whose own tags are its author's, and says nothing of its platforms", () => {
    for (const row of COMMUNITY_ROWS) {
        assert.deepEqual({ role: row.role, install: row.install, platforms: row.platforms }, { role: 'community', install: `npx crossbind add ${row.name}`, platforms: null }, row.name);
    }
});

test("a row's summary is its package's description, which npm shows", () => {
    for (const { id, summary } of ROWS) {
        const description = manifestOf(id).description.replace(/^crossbind (app )?extension: /, '').replace(/\.$/, '');
        assert.equal(description.slice(1), summary.slice(1), id);
        assert.equal(description[0].toLowerCase(), summary[0].toLowerCase(), id);
    }
});

test("every row's package has the keyword of its category, by which npm finds those of one kind", () => {
    const keywords = {
        publishing: ['publishing'], installers: ['installer'], system: ['system', 'host'], links: ['launch'], webview: ['page'], sources: ['package-source'], languages: ['language'], integrations: ['integration'],
    };
    for (const { id, category } of ROWS) {
        assert.ok((keywords[category] ?? [category]).some((keyword) => manifestOf(id).keywords.includes(keyword)), `${id} has no keyword of ${category}`);
    }
});

test('every row of ours sits under the category its package.json names, and every library carries the keyword', () => {
    for (const { id, category } of ROWS) assert.equal(category, manifestOf(id).crossbind.category, id);
    for (const { id, category } of LIBRARY_ROWS) {
        const manifest = JSON.parse(read(`extensions/${id}/base/package.json`));
        assert.equal(category, manifest.crossbind.category, id);
        assert.ok(manifest.keywords.includes('crossbind-extension'), `${id} has no keyword crossbind-extension`);
    }
    for (const { category } of [...ROWS, ...LIBRARY_ROWS]) assert.ok(CATEGORY_IDS.includes(category), category);
});

test('the groups come as the categories list them, libraries first, each category under its group with every row it has', () => {
    const others = COMMUNITY_ROWS.some(({ category }) => category === 'other') ? ['other'] : [];
    assert.deepEqual(CATALOG_GROUPS.map(({ id }) => id), ['libraries', 'app', 'services', 'shipping', 'tools', ...others]);
    for (const group of CATALOG_GROUPS.filter(({ id }) => id !== 'other')) {
        const listed = CATEGORY_GROUPS.find(({ id }) => id === group.id).categories.map(({ id }) => id);
        assert.deepEqual(group.categories.map(({ id }) => id), listed.filter((id) => group.categories.some((category) => category.id === id)), group.id);
    }
    const shown = CATALOG_GROUPS.flatMap((group) => [...group.categories.flatMap((category) => category.rows), ...group.rows].map(({ href }) => href));
    assert.deepEqual(shown.toSorted(), [...LIBRARY_ROWS, ...ROWS, ...COMMUNITY_ROWS].map(({ href }) => href).toSorted());
});

test('each category has a unique URL key and the packaging reference lists it under its group', () => {
    assert.equal(new Set(CATEGORY_IDS).size, CATEGORY_IDS.length);
    const start = packaging.blocks.findIndex(({ id }) => id === 'categories');
    assert.ok(start >= 0);
    const table = packaging.blocks.slice(start).find(({ type }) => type === 'table');
    assert.deepEqual(table.rows.map(([label, values]) => [label, values.replaceAll('`', '').split(', ')]),
        CATEGORY_GROUPS.map(({ label, categories }) => [label, categories.map(({ id }) => id)]));
    for (const { id, categories } of CATALOG_GROUPS) {
        for (const category of categories) {
            const url = new URL('https://crossbind.dev/extensions/?category=' + category.id);
            assert.equal(filtersOf(url, CATALOG_GROUPS).group, id);
        }
    }
});

test('service integrations keep their app role and searchable package keywords', () => {
    const services = CATALOG_GROUPS.find(({ id }) => id === 'services');
    const rows = services.categories.flatMap(({ rows }) => rows).filter(({ kind }) => kind === 'extension');
    assert.equal(rows.length, 35);
    for (const row of rows) {
        assert.equal(row.role, 'app', row.id);
        assert.deepEqual(row.keywords, manifestOf(row.id).keywords);
        assert.ok(!row.keywords.includes('system'), row.id);
    }
    assert.ok(rowsOf('analytics').includes('meta'));
    assert.ok(rowsOf('communication').includes('livekit'));
    assert.ok(rowsOf('payments').includes('stripe'));
    assert.ok(rowsOf('system').includes('local-notifications'));
    for (const row of LIBRARY_ROWS) {
        assert.deepEqual(row.keywords, JSON.parse(read(`extensions/${row.id}/base/package.json`)).keywords);
    }
});

// A page's head says what its row on /extensions/ says, so a page is found under the group and category its row is in.
test('every library and extension page heads with its own row, under its group and category', () => {
    for (const page of [...PORT_PAGES, ...EXTENSION_PAGES]) {
        const { group, category, row } = catalogEntryOf(`${page.path}/`);
        assert.equal(row.href, `${page.path}/`);
        assert.ok(category.rows.includes(row) && group.categories.includes(category), page.path);
    }
    assert.throws(() => catalogEntryOf('/extensions/no-such-thing/'), /\/extensions\/no-such-thing\//);
});

test("a community package comes after crossbind's own under its category, marked as the community's", () => {
    assert.ok(COMMUNITY_ROWS.length, 'the offline fixture lists one community package');
    for (const item of COMMUNITY_ROWS) {
        const rows = CATALOG_GROUPS.flatMap((group) => [...group.categories.filter(({ id }) => id === item.category).flatMap((category) => category.rows), ...(group.id === item.category ? group.rows : [])]);
        const kinds = rows.map(({ kind }) => kind);
        assert.ok(kinds.includes('community'), item.name);
        assert.equal(kinds.indexOf('community'), kinds.length - kinds.filter((kind) => kind === 'community').length, item.category);
        assert.ok(item.marks.includes('community'), item.name);
    }
});

test('the code of an extension in the guide is the code of the example, line by line', () => {
    for (const { source, code } of ANATOMY) {
        const lines = new Set(read(source).split('\n').map((line) => line.trim()));
        for (const line of code.split('\n').map((text) => text.trim()).filter(Boolean)) {
            assert.ok(lines.has(line), `${source} has no line: ${line}`);
        }
    }
});

test('every name of what an extension reaches is one the contract has', () => {
    const names = REACH.flatMap(([, through]) => [...through.matchAll(/`([^`]+)`/g)].map((match) => match[1]));
    assert.ok(names.length > 30);
    for (const name of names) {
        const bare = name.replace(/\(\)$/, '').replace(/^registry\./, '').replace(/^app\.ios\./, '');
        assert.ok(CONTRACT.includes(bare) || NATIVE_API.includes(bare), `${name} is neither in the Extension API pages nor in extension.h`);
    }
});

test('the catalog matches the parts, uploads and package sources in the public descriptors', async () => {
    async function descriptor(name, options) {
        const entry = manifestOf(name).exports['.'];
        const file = typeof entry === 'string' ? entry : entry.node ?? entry.default;
        const module = await import(new URL(`extensions/${name}/${file}`, ROOT));
        return module.default(options);
    }
    const part = async (name, options) => (await descriptor(name, options)).gives?.['app:part'];
    assert.deepEqual((await part('menu')).roles, ['notification', 'tray']);
    assert.equal((await part('updater')).update, undefined);
    assert.equal((await descriptor('google-play')).publisher.takes.android.form, 'aab');
    assert.equal((await descriptor('app-store')).publisher.takes.ios.form, 'xcarchive');
    const options = { activities: { types: ['com.example.edit'] }, shortcuts: { items: [{ type: 'new', title: 'New' }] } };
    for (const name of rowsOf('links')) assert.ok(await part(name, options[name]), name);
    for (const name of rowsOf('sources')) assert.equal(typeof (await descriptor(name)).combine, 'function', name);
    assert.equal(typeof (await descriptor('conan')).packageSource.install, 'function');
});
