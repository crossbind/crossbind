import { test } from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import COMPARE_PAGE, { COMPARE_GROUPS, COMPARE_PAGES } from '../src/compare/index.js';
import { ALL_TOOLS, APP_TOOLS, BINDING_TOOLS, FACTS_READ_AT, docsOf } from '../src/compare/tools.js';
import { formatPublishedAt } from '../src/changelog/format.js';
import { HERO_HEADLINE, HERO_LEDE } from '../src/data.js';
import { fill, loadLanguage, localizePage } from '../src/i18n/index.js';
import { RELEASE } from '../src/release.js';
import { SITE_ROUTES } from '../src/site-pages.js';

const PAGES = [COMPARE_PAGE, ...COMPARE_PAGES];
await loadLanguage('tr');
const RESULTS = new URL('../../benchmarks/compare/results/', import.meta.url);
const resultsOf = (study) => JSON.parse(readFileSync(new URL(`${study}.json`, RESULTS), 'utf8'));

const pageOf = (name) => COMPARE_PAGES.find(({ path }) => path === `/compare/${name}`);
const tablesOf = ({ blocks }) => blocks.filter(({ type }) => type === 'versus');
const nameOf = ({ title }) => title.replace('crossbind vs ', '');
const VERSUS_PAGES = COMPARE_PAGES.filter(({ title }) => title.startsWith('crossbind vs '));
// A tool's name in a table with a row for each links its comparison: `[Electron](/compare/electron/)`.
const LINKED = /^\[(.+)\]\((.+)\)$/;
const toolOf = (name) => name.match(LINKED)?.[1] ?? name;

// The page's own words: what a reader reads, without link addresses, inline code and the names of licenses. A measured
// value fills a template, so it is not among them.
function ownWords(page) {
    const keys = [];
    localizePage('tr', page, { used: (key) => keys.push(key) });
    return keys.map((key) => key.replace(/\]\([^)]*\)/g, ']').replace(/`[^`]*`/g, '').replace(/\b(?:Apache|MPL)-2\.0\b/g, ''));
}
const typedNumbers = (page) => ownWords(page).filter((words) => /\d/.test(words));

test('every comparison is a page of the site, and the page of every tool and the footer link them', () => {
    const footer = readFileSync(new URL('../src/sections/Closing.jsx', import.meta.url), 'utf8');
    assert.ok(footer.includes('COMPARE_PAGE.href'));
    const linked = JSON.stringify(COMPARE_PAGE.blocks);
    for (const { href } of PAGES) assert.ok(SITE_ROUTES.includes(href), href);
    for (const page of COMPARE_PAGES) assert.ok(linked.includes(`[${nameOf(page)}](${page.href})`), page.href);
});

test('every tool in the tables has a comparison with crossbind, which its name there links', () => {
    assert.deepEqual(VERSUS_PAGES.map(nameOf).toSorted(), ALL_TOOLS.filter((tool) => tool !== 'crossbind').toSorted());
    const hrefs = Object.fromEntries(VERSUS_PAGES.map((page) => [nameOf(page), page.href]));
    for (const page of PAGES) {
        for (const { tools } of tablesOf(page).filter(({ isByTool }) => isByTool)) {
            assert.equal(tools[0], 'crossbind', page.href);
            for (const name of tools.slice(1)) assert.equal(name.match(LINKED)?.[2], hrefs[toolOf(name)], `${page.href}: ${name}`);
        }
    }
});

test('a table\'s links open the page\'s language', () => {
    const [table] = tablesOf(localizePage('tr', { blocks: [{ type: 'versus', isByTool: true, tools: ['crossbind', '[Guide](/guide/)'], rows: [] }] }));
    assert.deepEqual(table.tools, ['crossbind', '[Guide](/tr/guide/)']);
});

test('every comparison renders in the compare shell, whose sidebar lists each once, under its tool\'s name', () => {
    const app = readFileSync(new URL('../src/App.jsx', import.meta.url), 'utf8');
    assert.ok(app.includes("page.kind === 'compare') return <ComparePage"));
    for (const page of PAGES) assert.equal(page.kind, 'compare', page.href);
    assert.deepEqual(COMPARE_GROUPS.flatMap(({ pages }) => pages), COMPARE_PAGES);
    assert.equal(new Set(COMPARE_PAGES).size, COMPARE_PAGES.length);
    for (const page of VERSUS_PAGES) assert.equal(page.compare.tool, nameOf(page));
});

test('a comparison types no number: each comes from its study', () => {
    for (const page of PAGES) assert.deepEqual(typedNumbers(page), [], page.href);
});

test('the number check finds a typed number', () => {
    const page = {
        title: 'A page',
        blocks: [
            { type: 'p', text: fill('Measured: {value} ms.', { value: 12 }) },
            { type: 'p', text: 'Typed: 47% larger.' },
            { type: 'p', text: 'Code and link addresses keep theirs: `-O3`, [a link](https://example.com/1).' },
        ],
    };
    assert.deepEqual(typedNumbers(page), ['Typed: 47% larger.']);
});

// What a search result shows before it cuts the text. A translation has its own length.
const TITLE_MAX = 60;
const DESCRIPTION_MAX = 160;
test('a title and a description fit a search result, and the title names crossbind once at most', () => {
    for (const page of PAGES) {
        const { headTitle, description, href } = localizePage('en', page);
        assert.ok(headTitle.length <= TITLE_MAX, `${href}: ${headTitle.length}: ${headTitle}`);
        assert.ok(description.length <= DESCRIPTION_MAX, `${href}: ${description.length}: ${description}`);
        assert.ok(headTitle.split('crossbind').length <= 2, `${href}: ${headTitle}`);
    }
});

// Few readers have heard of crossbind, so each page opens with the whole of it: what the home page says, not only the
// part that the other tool does as well.
test('every comparison opens with what crossbind is, in the home page\'s words', () => {
    const headline = HERO_HEADLINE.replace('\n', ' ').replace(/^The /, 'the ');
    const [places] = HERO_LEDE.match(/web, .+ CLI/);
    for (const page of PAGES) {
        const { lede, blocks: [first] } = localizePage('en', page);
        const opening = [lede, ...(first.items ?? [first.text])].join('\n').replaceAll('*', '');
        assert.ok(opening.includes(`crossbind is ${headline}. `), `${page.href}: ${opening}`);
        assert.ok(opening.includes(places), `${page.href}: ${opening}`);
        assert.ok(opening.includes('C++ and Rust without writing bindings'), `${page.href}: ${opening}`);
    }
});

// The order a reader asks in: what each tool is, one table, when to pick each, then the same call in both.
test('a versus page says what each tool is, shows its table, then says when to pick each, then shows the code', () => {
    for (const page of VERSUS_PAGES) {
        const { href, blocks } = page;
        const names = ['crossbind', nameOf(page)];
        const [are, table, ...rest] = blocks;
        assert.deepEqual(are.items.map((item) => item.match(/^\*\*(.+?)\*\*/)[1]), names, href);
        assert.equal(table.type, 'versus', href);
        assert.deepEqual(table.tools, names, href);
        const [picks, code] = rest.filter(({ type }) => ['sides', 'h2'].includes(type));
        assert.deepEqual(picks.sides.map(([heading]) => heading.text), names.map((name) => `When to pick ${name}`), href);
        for (const [, list] of picks.sides) assert.equal(list.items.length, 3, href);
        assert.equal(code.id, 'code', href);
        const samples = rest.findLast(({ type }) => type === 'sides');
        assert.deepEqual(samples.sides.map(([heading]) => heading.text), names.map((name) => `With ${name}`), href);
    }
});

const MOST_WORDS = 4;
test('a table answers every row for every tool, in a mark or at most four words, crossbind first', () => {
    for (const page of PAGES) {
        assert.ok(tablesOf(page).length > 0, page.href);
        for (const { tools, rows } of tablesOf(page)) {
            assert.equal(tools[0], 'crossbind', page.href);
            for (const { label, cells } of rows) {
                assert.equal(cells.length, tools.length, `${page.href}: ${label}`);
                for (const cell of cells) {
                    const text = typeof cell === 'string' ? cell : (cell.text ?? '');
                    assert.ok(cell.mark || text, `${page.href}: ${label}`);
                    assert.ok(text.split(' ').length <= MOST_WORDS, `${page.href}: ${label}: ${text}`);
                }
            }
        }
    }
});

const labelsOf = (page) => tablesOf(page).flatMap(({ rows }) => rows.map(({ label }) => label));

test('the page of every tool has a row for each, and a link to where its facts were read', () => {
    const [coverage, apps, bindings] = tablesOf(COMPARE_PAGE);
    assert.deepEqual(coverage.tools.map(toolOf), ALL_TOOLS);
    assert.deepEqual(coverage.rows.map(({ label }) => label), ['Web', 'Mobile', 'Desktop', 'Server', 'CLI', 'C++ and Rust', 'Store upload']);
    assert.deepEqual(apps.tools.map(toolOf), APP_TOOLS);
    assert.deepEqual(bindings.tools.map(toolOf), BINDING_TOOLS);
    const { text } = COMPARE_PAGE.blocks.at(-1);
    for (const tool of [...APP_TOOLS, ...BINDING_TOOLS].filter((name) => name !== 'crossbind')) {
        assert.match(docsOf(tool), /^https:\/\//, tool);
        assert.ok(text.includes(`[${tool}](${docsOf(tool)})`), tool);
    }
});

test('a page shows a fact in one of its tables only', () => {
    for (const page of PAGES) assert.deepEqual(labelsOf(page).filter((label, index, labels) => labels.indexOf(label) !== index), [], page.href);
    // The names that the comparisons of two tools give to facts of the first table.
    for (const label of ['macOS, Windows, Linux', 'iOS, Android', 'Browser', 'Node.js']) assert.ok(!labelsOf(COMPARE_PAGE).includes(label), label);
});

// What the titles and descriptions promise, the tables answer.
test('the pages about apps say where the native code runs, who uploads to a store and what one Mac builds', () => {
    for (const name of ['electron', 'tauri', 'electrobun', 'deno-desktop', 'wails', 'neutralinojs']) {
        for (const label of ['C++ and Rust in browsers', 'Store upload', 'Build for every system on one Mac']) assert.ok(labelsOf(pageOf(name)).includes(label), `${name}: ${label}`);
    }
    for (const name of ['capacitor', 'expo', 'nitroui', 'exact', 'one', 'native-shell']) {
        for (const label of ['C++ and Rust', 'macOS, Windows, Linux', 'Web', 'Updates without a store', 'Store upload']) assert.ok(labelsOf(pageOf(name)).includes(label), `${name}: ${label}`);
    }
    for (const label of ['iOS, Android', 'Web']) assert.ok(labelsOf(pageOf('electron-alternatives')).includes(label), label);
});

// npm's default version of a package may be a placeholder until the first stable release, and npx finds the project's
// crossbind only once its packages are installed.
test('the commands that start a project name the release, and install its packages before crossbind adds one', () => {
    for (const { href, blocks } of VERSUS_PAGES) {
        const [ours] = blocks.findLast(({ type }) => type === 'sides').sides;
        const commands = ours.find(({ code }) => code?.startsWith('npm create ')).code.replaceAll('\\\n', '').split('\n');
        assert.match(commands[0], new RegExp(`^npm create crossbind${RELEASE.distTagSuffix} my-app `), href);
        const added = commands.findIndex((command) => command.startsWith('npx crossbind add '));
        if (added < 0) continue;
        assert.ok(commands[added].endsWith(`${RELEASE.distTagSuffix}`), href);
        assert.ok(commands.slice(0, added).includes('npm install'), href);
    }
});

// Each table's measured rows: the study, its tools in the table's order, and the row's name with the unit it is read in.
const MB = [1e6, 'MB'];
const KB = [1000, 'KB'];
const SECONDS = [1000, 's'];
const MS = [1, 'ms'];
const DESKTOP = { appSize: ['App size', MB], memory: ['Memory', MB], startup: ['Startup time', MS], build: ['Clean build time', SECONDS] };
const PHONES = { ios: ['100,000 calls, iOS', MS], android: ['100,000 calls, Android', MS] };
const calls = ['100,000 calls', MS];
const WEB = { bundleSize: ['Bundle size', KB], calls, build: ['Clean build time', SECONDS] };
const NODE = { addonSize: ['Addon size', KB], calls, build: ['Clean build time', SECONDS] };
const MEASURED = {
    electron: ['desktop', ['crossbind', 'electron'], DESKTOP],
    tauri: ['desktop', ['crossbind-rust', 'tauri'], DESKTOP],
    electrobun: ['desktop', ['crossbind', 'electrobun'], DESKTOP],
    'deno-desktop': ['desktop', ['crossbind', 'deno'], DESKTOP],
    wails: ['desktop', ['crossbind', 'wails'], DESKTOP],
    neutralinojs: ['desktop', ['crossbind', 'neutralinojs'], DESKTOP],
    'electron-alternatives': ['desktop', ['crossbind', 'electron', 'tauri', 'electrobun', 'deno', 'wails', 'neutralinojs'], DESKTOP],
    emscripten: ['web', ['crossbind', 'emscripten'], WEB],
    'wasm-bindgen': ['web', ['crossbind-rust', 'wasm-bindgen'], WEB],
    'napi-rs': ['node', ['crossbind-rust', 'napi-rs'], NODE],
    'node-addon-api': ['node', ['crossbind', 'node-addon-api'], NODE],
    'nitro-modules': ['phones', ['crossbind', 'nitro'], PHONES],
    uniffi: ['phones', ['crossbind-rust', 'uniffi'], PHONES],
};
const medianOf = (values) => [values].flat().toSorted((a, b) => a - b)[Math.floor([values].flat().length / 2)];
const inUnit = (value, unit) => Number(value.replace(/,/g, '').match(/^[\d.]+/)[0]) * { KB: 1000, MB: 1e6, ms: 1, s: 1000 }[unit];

test('every comparison shows its study\'s medians', () => {
    for (const name of Object.keys(MEASURED)) assert.ok(pageOf(name), name);
    for (const [name, [study, tools, metrics]] of Object.entries(MEASURED)) {
        const { runs } = resultsOf(study);
        const rows = tablesOf(pageOf(name)).flatMap((table) => table.rows);
        for (const [metric, [label]] of Object.entries(metrics)) {
            const row = rows.find((each) => each.label === label);
            assert.ok(row, `${name}: no "${label}"`);
            for (const [index, tool] of tools.entries()) {
                const shown = row.cells[index];
                const measured = medianOf(runs[tool][metric]);
                const HALF_A_STEP = 0.051;
                assert.ok(Math.abs(inUnit(shown, shown.split(' ').at(-1)) / measured - 1) < HALF_A_STEP, `${name}: ${label} of ${tool}: ${shown}, measured ${measured}`);
            }
        }
    }
});

// The other pages stand on what each tool's own documentation says.
test('a comparison without a study shows no measurement, and says what its facts come from and when they were read', () => {
    const labels = Object.values(MEASURED).flatMap(([, , metrics]) => Object.values(metrics).map(([label]) => label));
    const day = formatPublishedAt(FACTS_READ_AT, 'en');
    for (const page of VERSUS_PAGES.filter(({ path }) => !MEASURED[path.replace('/compare/', '')])) {
        assert.deepEqual(labelsOf(page).filter((label) => labels.includes(label)), [], page.href);
        const { text, isSmall } = page.blocks.at(-1);
        assert.ok(isSmall, page.href);
        assert.ok(text.startsWith(`We make crossbind. The ${nameOf(page)} column comes from [its documentation](${docsOf(nameOf(page))}), read on ${day}.`), `${page.href}: ${text}`);
        assert.ok(text.includes('[Suggest a correction]('), page.href);
    }
});

// `measure.mjs --trial` marks its results so.
test('no comparison shows trial numbers', () => {
    for (const [name, [study]] of Object.entries(MEASURED)) assert.equal(resultsOf(study).placeholder, undefined, name);
});

// What a page's words say of its measurements: one that turns it fails here until the words follow.
test('the words about the measurements hold', () => {
    const isLess = (study, metric, [less, more], times = 1) => {
        const [a, b] = [less, more].map((tool) => medianOf(resultsOf(study).runs[tool][metric]));
        assert.ok(a * times < b, `${study}: ${metric} of ${less} (${a}) is not ${times} times below ${more}'s (${b})`);
    };
    for (const tool of ['electron', 'electrobun', 'deno']) isLess('desktop', 'appSize', ['crossbind', tool], 10);
    for (const tool of ['crossbind', 'tauri', 'electrobun', 'deno', 'wails', 'neutralinojs']) isLess('desktop', 'appSize', [tool, 'electron']);
    isLess('web', 'bundleSize', ['emscripten', 'crossbind']);
    isLess('web', 'bundleSize', ['wasm-bindgen', 'crossbind-rust']);
    isLess('node', 'addonSize', ['napi-rs', 'crossbind-rust']);
    isLess('node', 'addonSize', ['node-addon-api', 'crossbind']);
    isLess('node', 'calls', ['napi-rs', 'crossbind-rust']);
});
