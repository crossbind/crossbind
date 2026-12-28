import { catalogAsSql } from '../../../tooling/learn/src/samples/sqlite/catalog.js';
import { APP_TEXT, CATALOG_COLUMNS, CATALOG_ROWS } from '../components/AppMockups.jsx';
import { systemWordsOf } from '../components/systemWords.js';
import { samplePrebuilt } from '../demos.js';
import { loadDemo } from '../live/runtime.js';
import { openCatalog, queryCatalog, toTable } from '../live/sqlite.js';
import { openFile } from './database.js';

const $ = (selector) => document.querySelector(selector);
const desktop = ['macos', 'linux', 'windows'].includes(process.env.CROSSBIND_PLATFORM);
const menu = new URLSearchParams(location.search).get('menu') === '1';
const sample = samplePrebuilt('sqlite');
let native, catalog, opened, rows;
let source = '';
let language = 'en';
let messages = {};
const t = (key) => messages[key] ?? key;

// Only the small catalogs needed by this window, in the device language.
const words = import.meta.glob('../i18n/*/{ui,examples,lab}.js', { import: 'default' });
async function localize() {
    const locale = navigator.language;
    const code = [locale, locale.split('-')[0]].find((lang) => words[`../i18n/${lang}/ui.js`]) ?? 'en';
    const data = await Promise.all(['ui', 'examples', 'lab'].map((file) => words[`../i18n/${code}/${file}.js`]?.()));
    if (navigator.language !== locale) return;
    language = code;
    messages = Object.assign({}, ...data);
    document.documentElement.lang = code;
    document.documentElement.dir = code === 'ar' ? 'rtl' : 'ltr';
    $('summary').textContent = systemWordsOf(code).fileMenu;
    $('#open').textContent = $('header button span').textContent = t(APP_TEXT.open);
    $('#reset').textContent = t(APP_TEXT.heading);
    $('input[type=search]').placeholder = t('Search');
    $('input[type=search]').setAttribute('aria-label', t('Search'));
    $('select').setAttribute('aria-label', 'SQLite');
    render();
}

function row(tag, values) {
    const tr = document.createElement('tr');
    for (const value of values) {
        const cell = document.createElement(tag);
        cell.textContent = value;
        tr.append(cell);
    }
    return tr;
}

function render() {
    const data = rows ?? {
        columns: Object.values(CATALOG_COLUMNS),
        rows: CATALOG_ROWS.map(({ category, names }) => [category, names.length, names.join(', ')]),
    };
    const query = $('input[type=search]').value.trim().toLocaleLowerCase(language);
    const results = data.rows.map(([first, ...rest]) => [opened ? first : t(first), ...rest])
        .filter((cells) => cells.join(' ').toLocaleLowerCase(language).includes(query));
    $('table').classList.toggle('catalog', !opened);
    $('h1').textContent = source || t(APP_TEXT.heading);
    $('thead').replaceChildren(row('th', opened ? data.columns : data.columns.map(t)));
    $('tbody').replaceChildren(...results.map((cells) => row('td', cells)));
    $('p').textContent = catalog ? `SQLite ${catalog.version} · ${results.length} / ${data.rows.length}`
        : sample ? t('Running…') : t('Sample data only. SQLite is unavailable in this build.');
}

function show(file, data, name) {
    opened?.close();
    opened = file;
    rows = data;
    source = name;
    $('select').replaceChildren(...(file?.names ?? []).map((item) => new Option(item, item)));
    $('select').hidden = $('#reset').hidden = !file;
    $('input[type=search]').value = '';
    render();
}

function enable(enabled) {
    $('#open').disabled = $('header button').disabled = !enabled;
}

$('#file').onchange = async ({ target }) => {
    const [file] = target.files;
    if (!file) return;
    target.value = '';
    enable(false);
    let next;
    try {
        next = await openFile(native, file, catalog.slot);
        if (!next.names.length) throw new Error(t('No tables found.'));
        show(next, next.table(next.names[0]), file.name);
    } catch (error) {
        next?.close();
        $('p').textContent = error.message;
    } finally {
        enable(true);
    }
};
$('select').onchange = ({ target }) => {
    try {
        rows = opened.table(target.value);
        $('input[type=search]').value = '';
        render();
    } catch (error) {
        $('p').textContent = error.message;
    }
};
$('input[type=search]').oninput = render;
$('#reset').onclick = () => show(null, catalog.table, '');
$('#open').hidden = !menu || desktop;
$('header').hidden = !menu || !desktop;
$('details').open = menu && desktop;
$('kbd').textContent = process.env.CROSSBIND_PLATFORM === 'macos' ? '⌘O' : 'Ctrl+O';
$('#open').onclick = $('header button').onclick = () => {
    $('details').open = false;
    $('#file').click();
};
addEventListener('pointerdown', ({ target }) => {
    if (!$('details').contains(target)) $('details').open = false;
});
addEventListener('keydown', (event) => {
    if (event.key === 'Escape') $('details').open = false;
    if (menu && desktop && (event.metaKey || event.ctrlKey) && event.key.toLowerCase() === 'o') {
        event.preventDefault();
        $('header button').click();
    }
});
addEventListener('languagechange', localize);
await localize();
if (sample) {
    try {
        native = await loadDemo('sample-sqlite', { useWorker: false, paths: { js: sample.script, wasm: sample.wasm } }, sample);
        const state = await openCatalog(native, catalogAsSql);
        catalog = { ...state, table: toTable(await queryCatalog(native, state)) };
        show(null, catalog.table, '');
        enable(true);
    } catch (error) {
        $('p').textContent = error.message;
    }
}
