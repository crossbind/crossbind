import assert from 'node:assert/strict';
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import { test } from 'node:test';
import { fileURLToPath, pathToFileURL } from 'node:url';
import { parseReleaseNotes } from '../../release/release-lib.mjs';
import {
    catalogFile,
    catalogsOf,
    englishNote,
    formsProblemOf,
    glossaryOf,
    headerOf,
    keptParts,
    lackingOf,
    literal,
    mergeCatalog,
    neededKeysOf,
    notFoundPageOf,
    pluralsIn,
    problemOf,
    REFERENCE,
    renderCatalog,
    renderNote,
} from '../i18n.mjs';

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..', '..', '..');
const I18N = path.join(ROOT, 'landing', 'src', 'i18n');
const REFERENCE_NOTES = path.join(ROOT, 'releases', 'crossbind', REFERENCE);
const char = (point) => String.fromCodePoint(point);
const BACKSLASH = char(0x5c);

test('a literal reads back as the string it writes, and shows every character a reader cannot see as its escape', () => {
    const texts = [
        "it's",
        'say "hi"',
        `it's "both"`,
        `a ${BACKSLASH} backslash`,
        'two\nlines',
        `agent${char(0xa0)}era`,
        `50${char(0x202f)}%`,
        `zero${char(0x200b)}width`,
        `${char(0x2068)}isolated${char(0x2069)}`,
        `tag${char(0xe0001)}`,
        'an emoji 🚀 stays',
    ];
    for (const text of texts) {
        const written = literal(text);
        assert.equal(new Function(`return ${written};`)(), text, written);
        assert.doesNotMatch(written.replaceAll(' ', ''), /[\p{Zs}\p{Zl}\p{Zp}\p{Cf}\n]/u, written);
    }
    assert.ok(literal(`agent${char(0xa0)}era`).includes(`${BACKSLASH}u00a0`));
    assert.ok(literal(`tag${char(0xe0001)}`).includes(`${BACKSLASH}u{e0001}`));
});

test(`every ${REFERENCE} catalog is an object of strings, and reads back the same once written as a new language's`, async () => {
    const catalogs = catalogsOf(REFERENCE);
    assert.ok(catalogs.length > 100, `${catalogs.length} catalogs`);
    const dir = fs.mkdtempSync(path.join(os.tmpdir(), 'i18n-catalogs-'));
    try {
        for (const catalog of catalogs) {
            const source = catalogFile(REFERENCE, catalog);
            const { default: strings } = await import(pathToFileURL(source).href);
            assert.ok(
                Object.values(strings).every((value) => typeof value === 'string'),
                catalog,
            );
            const copy = path.join(dir, catalog.replaceAll('/', '--'));
            fs.writeFileSync(copy, renderCatalog(headerOf(fs.readFileSync(source, 'utf8'), 'zh-CN'), Object.entries(strings)));
            const { default: again } = await import(pathToFileURL(copy).href);
            assert.deepEqual(again, strings, catalog);
        }
    } finally {
        fs.rmSync(dir, { recursive: true, force: true });
    }
});

test("a translation keeps its English's placeholders, inline code and link targets, in whatever order it puts them", () => {
    const english = 'Run `crossbind build` for {count} targets, as [the guide](/guide/cli/) says.';
    assert.equal(problemOf(english, '[Rehber](/guide/cli/), {count} hedef için `crossbind build` çalıştırın der.'), null);
    assert.match(problemOf(english, 'Run `crossbind build` for many targets, as [the guide](/guide/cli/) says.'), /\{count\}/);
    assert.match(problemOf(english, 'Run `crossbind make` for {count} targets, as [the guide](/guide/cli/) says.'), /crossbind build/);
    assert.match(problemOf(english, 'Run `crossbind build` for {count} targets, as [the guide](/guide/) says.'), /\/guide\/cli\//);
    assert.equal(problemOf(english, ' '), 'is empty');
    assert.deepEqual(keptParts(english), ['/guide/cli/', '`crossbind build`', '{count}']);
});

test("a catalog keeps the reference's order, its own translations and the new ones, and drops what the reference lost", () => {
    const { entries, dropped } = mergeCatalog(['a', 'b', 'c'], { c: 'C', gone: 'G' }, { a: 'A', b: 'B' });
    assert.deepEqual(entries, [
        ['a', 'A'],
        ['b', 'B'],
        ['c', 'C'],
    ]);
    assert.deepEqual(dropped, ['gone']);
    assert.throws(() => mergeCatalog(['a', 'b'], {}, { a: 'A' }), /1 strings have no translation, the first: b/);
});

// A fixture language that writes four plural forms, as Polish does, and a count's noun of the site: no real catalog.
const FORMS = { categories: ['one', 'few', 'many', 'other'], plurals: [{ one: '{count} file', other: '{count} files' }] };
const COMPLETE = { one: '{count} plik', few: '{count} pliki', many: '{count} plików', other: '{count} pliku' };

test("the site marks a count's noun with plural(), its English singular and plural, on one line or several", () => {
    const source = [
        "counted(lang, n, plural('{count} file', '{count} files'));",
        'counted(lang, n, plural(',
        "    'it\\'s {count} row',",
        '    "{count} \\"rows\\"",',
        '));',
    ].join('\n');
    assert.deepEqual(pluralsIn(source), [
        { one: '{count} file', other: '{count} files' },
        { one: "it's {count} row", other: '{count} "rows"' },
    ]);
});

test("a language that writes its plural forms lacks every form of a count's plural, and nothing of its singular", () => {
    const reference = ['Open', '{count} file', '{count} files'];
    const lacking = { key: '{count} files', forms: FORMS.categories };
    assert.deepEqual(neededKeysOf(reference, FORMS), ['Open', '{count} files']);
    assert.deepEqual(lackingOf(reference, {}, FORMS), ['Open', lacking]);
    const { many, ...withoutMany } = COMPLETE;
    assert.deepEqual(lackingOf(reference, { Open: 'Otwórz', '{count} files': withoutMany }, FORMS), [lacking]);
    assert.deepEqual(lackingOf(reference, { Open: 'Otwórz', '{count} files': { ...COMPLETE, few: 'kilka plików' } }, FORMS), [lacking]);
    assert.deepEqual(lackingOf(reference, { Open: 'Otwórz', '{count} files': COMPLETE }, FORMS), []);
    assert.deepEqual(lackingOf(reference, { Open: 'Otwórz' }), ['{count} file', '{count} files']);
});

test("a count's forms stand for its English plural with every category and no other, each keeping its placeholders", () => {
    const { many, ...withoutMany } = COMPLETE;
    assert.equal(formsProblemOf('{count} files', COMPLETE, FORMS.categories), null);
    assert.equal(formsProblemOf('{count} files', withoutMany, FORMS.categories), 'lacks its many form');
    assert.equal(
        formsProblemOf('{count} files', { ...COMPLETE, two: '{count} pliki' }, FORMS.categories),
        'has a two form, which the language lacks',
    );
    assert.equal(formsProblemOf('{count} files', { ...COMPLETE, few: 'kilka plików' }, FORMS.categories), 'its few form keeps "" of "{count}"');
    assert.equal(formsProblemOf('{count} files', '{count} pliki', FORMS.categories), 'is not an object of its forms: one, few, many, other');
    assert.equal(formsProblemOf('{count} files', null, FORMS.categories), 'is not an object of its forms: one, few, many, other');
});

test("a count's forms are written into the catalog as an object, and read back the same", async () => {
    const entries = [
        ['Open', 'Otwórz'],
        ['{count} files', COMPLETE],
    ];
    const source = renderCatalog('// A fixture.', entries);
    assert.match(source, /^ {4}'\{count\} files': \{\n {8}one: '\{count\} plik',$/m);
    const dir = fs.mkdtempSync(path.join(os.tmpdir(), 'i18n-forms-'));
    try {
        const file = path.join(dir, 'catalog.js');
        fs.writeFileSync(file, source);
        const { default: again } = await import(pathToFileURL(file).href);
        assert.deepEqual(again, Object.fromEntries(entries));
    } finally {
        fs.rmSync(dir, { recursive: true, force: true });
    }
});

test("a new language's catalog says what it is in that language's name, and points at its own notes", () => {
    const source = "// The changelog's frame in Turkish. The notes are releases/crossbind/tr/<version>.md.\nexport default {};\n";
    assert.equal(headerOf(source, 'zh-CN'), "// The changelog's frame in Chinese (China). The notes are releases/crossbind/zh-CN/<version>.md.");
    assert.equal(headerOf('export default {};\n', 'zh-CN'), '');
});

test("a changelog section is handed out as its summary on one line and its body at the note's heading level", () => {
    const body = 'First stable release, published\nin January.\n\n### Highlights\n\n- One.\n\n### Fixes\n\nNone.';
    assert.equal(englishNote(body), 'summary: First stable release, published in January.\n\n## Highlights\n\n- One.\n\n## Fixes\n\nNone.\n');
});

test(`a translated section is written as ${REFERENCE}'s notes are: every one of them reads back word for word`, () => {
    const names = fs.readdirSync(REFERENCE_NOTES).filter((name) => name.endsWith('.md'));
    assert.ok(names.length > 20, `${names.length} notes`);
    for (const name of names) {
        const text = fs.readFileSync(path.join(REFERENCE_NOTES, name), 'utf8');
        const { metadata, body } = parseReleaseNotes(text, name);
        const isSummaryAlone = body.trim().startsWith('<!--');
        assert.equal(
            renderNote({ version: metadata.version, summary: metadata.summary, body: isSummaryAlone ? '' : body, hash: metadata.translates }),
            text,
            name,
        );
    }
});

test('a section that is its summary alone gets a body a note can have', () => {
    const text = renderNote({ version: '1.0.0', summary: 'İlk kararlı sürüm.', body: '\n', hash: '0123456789ab' });
    const { metadata, body } = parseReleaseNotes(text, '1.0.0.md');
    assert.equal(metadata.translates, '0123456789ab');
    assert.equal(body.trim(), '<!-- The 1.0.0 entry is its summary alone. -->');
});

test("a new language's glossary asks every term and release-note heading the reference decided", () => {
    const reference = fs.readFileSync(path.join(I18N, REFERENCE, 'GLOSSARY.md'), 'utf8');
    const glossary = glossaryOf(reference, 'zh-CN');
    const rows = (markdown) => markdown.split('\n').filter((line) => /^\| (?!English |-)/.test(line) && !line.startsWith('|---'));
    assert.equal(rows(glossary).length, rows(reference).length);
    assert.ok(rows(glossary).every((row) => row.endsWith('| |')));
    assert.match(glossary, /^# Chinese \(China\) glossary$/m);
});

test("a new language's not-found page names its language and its home, and its direction where its script runs from the right", () => {
    const english = '<html lang="en">\n<a href="/">Home</a>';

    assert.equal(notFoundPageOf(english, 'ar'), '<html lang="ar" dir="rtl">\n<a href="/ar/">Home</a>');
    assert.equal(notFoundPageOf(english, 'pl'), '<html lang="pl">\n<a href="/pl/">Home</a>');
});
