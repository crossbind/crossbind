import { test } from 'node:test';
import assert from 'node:assert/strict';
import { SITE_DESCRIPTION } from '../src/data.js';
import {
    fillIn, loadLanguages, localizePage, localizePath, translate, typeset, typesetCatalog, untypeset,
} from '../src/i18n/index.js';
import { searchGuide } from '../src/guide/search.js';
import { SITE_PAGES } from '../src/site-pages.js';
import polishUi from '../src/i18n/pl/ui.js';

await loadLanguages();

test('a Polish one-letter word holds on to the word after it with a no-break space, wherever a word starts', () => {
    assert.equal(
        typeset('pl', 'W systemie Linux działa w przeglądarce i w Node.js, a kota (o ile trzeba) „i tak” z psem.'),
        'W\u00a0systemie Linux działa w\u00a0przeglądarce i\u00a0w\u00a0Node.js, a\u00a0kota (o\u00a0ile trzeba) „i\u00a0tak” z\u00a0psem.',
    );
});

test('inline code, a link and a placeholder keep their characters, and the placeholder still fills in', () => {
    const shown = typeset('pl', 'Uruchom `echo a b` w [katalogu z danymi](/guide/files/) z {count} plikami i {name}');
    assert.equal(shown, 'Uruchom `echo a b` w\u00a0[katalogu z\u00a0danymi](/guide/files/) z\u00a0{count} plikami i\u00a0{name}');
    assert.equal(fillIn(shown, { count: 3, name: 'zlib' }, 'pl'), 'Uruchom `echo a b` w\u00a0[katalogu z\u00a0danymi](/guide/files/) z\u00a03 plikami i\u00a0zlib');
});

test('typesetting typeset words changes nothing', () => {
    const once = typeset('pl', 'a i w domu, z nami i o nas');
    assert.equal(once, 'a\u00a0i\u00a0w\u00a0domu, z\u00a0nami i\u00a0o\u00a0nas');
    assert.equal(typeset('pl', once), once);
});

test('a language without typesetting of its own reads as written', () => {
    for (const lang of ['en', 'tr', 'fr', 'it', 'ru']) assert.equal(typeset(lang, 'a i w domu'), 'a i w domu');
});

test('the Polish catalog is typeset as it loads, while its files keep plain spaces and English pages none', () => {
    const line = SITE_DESCRIPTION;
    assert.equal(
        polishUi[line],
        'Twórz i publikuj aplikacje na urządzenia mobilne, komputery, serwery, do przeglądarki i terminala z jednej bazy kodu. Używaj C++ i Rust bez pisania bindingów.',
    );
    assert.equal(
        translate('pl', line),
        'Twórz i\u00a0publikuj aplikacje na urządzenia mobilne, komputery, serwery, do przeglądarki i\u00a0terminala z\u00a0jednej bazy kodu. Używaj C++ i\u00a0Rust bez pisania bindingów.',
    );
    assert.equal(translate('en', line), line);
});

test("a release note's prose is typeset, and its code, ids and file names stay as written", () => {
    const note = {
        translates: 'f00d',
        blocks: [
            { type: 'h2', id: 'a-b', text: 'Zmiany w wersji' },
            { type: 'ul', items: ['a to', 'i tamto'] },
            { type: 'code', file: 'sh', code: 'echo a b\ncd w z' },
            { type: 'table', head: ['Nazwa', 'w tabeli'], rows: [['a b', 'z c']] },
            { type: 'callout', tone: 'note', title: 'Uwaga', text: 'o tym' },
        ],
    };
    const catalog = { messages: { 'In a browser': 'w przeglądarce' }, releaseNotes: { '1.0.0': note } };

    const shown = typesetCatalog('pl', catalog);

    assert.equal(shown.messages['In a browser'], 'w\u00a0przeglądarce');
    assert.deepEqual(shown.releaseNotes['1.0.0'], {
        translates: 'f00d',
        blocks: [
            { type: 'h2', id: 'a-b', text: 'Zmiany w\u00a0wersji' },
            { type: 'ul', items: ['a\u00a0to', 'i\u00a0tamto'] },
            { type: 'code', file: 'sh', code: 'echo a b\ncd w z' },
            { type: 'table', head: ['Nazwa', 'w\u00a0tabeli'], rows: [['a\u00a0b', 'z\u00a0c']] },
            { type: 'callout', tone: 'note', title: 'Uwaga', text: 'o\u00a0tym' },
        ],
    });
    assert.equal(note.blocks[0].text, 'Zmiany w wersji');
    assert.equal(typesetCatalog('en', catalog), catalog);
});

// The guide's search splits a query at any white space, U+00A0 included, and finds each word alone, so a phrase a
// Polish page shows with a no-break space is found as a reader types it and as they copy it from the page.
test('a search in Polish finds a phrase its page shows with a no-break space, typed or copied', () => {
    const page = SITE_PAGES.find((candidate) => JSON.stringify(localizePage('pl', candidate)).includes('OPFS w\u00a0przeglądarce'));
    assert.ok(page, 'no Polish page shows "OPFS w\u00a0przeglądarce"');
    const pagesFound = (query) => searchGuide(query, 'pl').map((hit) => hit.href.split('#')[0]);
    assert.ok(pagesFound('OPFS w przeglądarce').includes(localizePath('pl', page.href)));
    assert.deepEqual(pagesFound('OPFS w\u00a0przeglądarce'), pagesFound('OPFS w przeglądarce'));
});

test('a line a reader copies has plain spaces', () => {
    assert.equal(untypeset('Pobierz instrukcje i\u00a0wykonaj je, a\u00a0potem'), 'Pobierz instrukcje i wykonaj je, a potem');
});
