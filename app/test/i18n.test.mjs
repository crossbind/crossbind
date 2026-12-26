import { test } from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync, readdirSync } from 'node:fs';
import {
    DEFAULT_LANGUAGE, LANGUAGES, hasPluralForms, localeOf, pluralCategoriesOf,
} from '@crossbind/learn/src/i18n/languages.js';
import {
    appSources, formsProblemOf, neededKeysOf, pluralsIn, problemOf, unquote,
} from '../../scripts/site/i18n.mjs';
import { DEVICE_STEPS } from '../src/device.js';
import { counted, i18n, rich, setLanguage, t } from '../src/i18n/index.js';
import { NATIVE_WORDS, nativeWords } from '../src/nativeWords.js';
import { SYSTEM_TEXTS, systemText } from '../system-texts.mjs';

const CODES = LANGUAGES.map(({ code }) => code).filter((code) => code !== DEFAULT_LANGUAGE);
const MARKED = /\b(?:t|msg|rich)\(\s*(['"])((?:\\.|(?!\1).)*)\1/g;
const PREVIEW = new URL('../../extensions/preview/native/', import.meta.url);

const sources = appSources();
const plurals = sources.flatMap(pluralsIn);
const deviceTexts = DEVICE_STEPS.flatMap(({ part, title, lede, blocks }) => [
    part, title, lede, ...blocks.flatMap((block) => [block.title, block.text]),
]).filter(Boolean);
const words = [...new Set([
    ...sources.flatMap((source) => [...source.matchAll(MARKED)].map((match) => unquote(match[2]))),
    ...plurals.flatMap(({ one, other }) => [one, other]),
    ...deviceTexts,
    ...NATIVE_WORDS,
])];
const catalogOf = async (code) => (await import(`../src/i18n/${code}/index.js`)).default;

test('the app is read whole: its pages, its lessons and what its native code writes', () => {
    assert.ok(words.length > 180, `${words.length} strings`);
    for (const known of ['Learn', 'Checking…', 'A dialog', 'Close preview', '{count} compiles left today']) assert.ok(words.includes(known), known);
});

for (const code of CODES) {
    test(`every word of the app's is in ${code}`, async () => {
        const catalog = await catalogOf(code);
        const categories = hasPluralForms(code) ? pluralCategoriesOf(localeOf(code)) : undefined;
        const others = new Set(categories ? plurals.map(({ other }) => other) : []);
        const problems = neededKeysOf(words, { plurals, categories }).flatMap((english) => {
            if (!Object.hasOwn(catalog, english)) return [`lacks: ${english}`];
            const problem = others.has(english) ? formsProblemOf(english, catalog[english], categories) : problemOf(english, catalog[english]);
            return problem ? [`${english}: ${problem}`] : [];
        });
        assert.deepEqual(problems, []);
    });

    test(`${code} holds no word the app has no use for, and no sentence left in English`, async () => {
        const own = Object.assign({}, ...await Promise.all(['app', 'device', 'native'].map(async (name) => (await import(`../src/i18n/${code}/${name}.js`)).default)));
        assert.deepEqual(Object.keys(own).filter((key) => !words.includes(key)), []);
        const isSentence = (english) => /[a-z] .*[a-z] .*[a-z] /.test(english);
        assert.deepEqual(Object.entries(own).filter(([english, text]) => isSentence(english) && text === english).map(([english]) => english), []);
    });
}

test("Arabic keeps the signs of C++ on its right: a left-to-right mark follows them, in the app and on the stores' pages", async () => {
    const store = new URL('../store/', import.meta.url);
    const listings = ['app-store/ar-SA', 'google-play/ar', 'microsoft-store/ar-SA'].flatMap((folder) => readdirSync(new URL(folder, store), { recursive: true })
        .filter((name) => /\.(?:txt|json)$/.test(name)).map((name) => readFileSync(new URL(`${folder}/${name}`, store), 'utf8')));
    const lines = [...Object.values(await catalogOf('ar')).flatMap((text) => (typeof text === 'string' ? [text] : Object.values(text))), ...listings.flatMap((text) => text.split('\n'))]
        .filter((line) => line.includes('C++') && /\p{Script=Arabic}/u.test(line));
    assert.ok(lines.length > 10, `${lines.length} lines`);
    assert.deepEqual(lines.filter((line) => /C\+\+(?!\u200e)/.test(line)), []);
});

test("the page's list of the native code's words is what that code says", () => {
    const decoded = (body) => unquote(body.replace(/(?:\\x[0-9A-F]{2})+/g, (bytes) => Buffer.from(bytes.replaceAll('\\x', ''), 'hex').toString()));
    const said = new Set();
    for (const file of readdirSync(PREVIEW, { recursive: true }).filter((name) => /\.(cpp|mm|java)$/.test(name))) {
        const source = readFileSync(new URL(file, PREVIEW), 'utf8');
        assert.doesNotMatch(source, /(?:\.title = @|setText\()"/, `${file} shows a word as it is, in English`);
        for (const [, body, name] of source.matchAll(/\bsaid\(\s*(?:"((?:[^"\\]|\\.)*)"|([A-Z_]+)\b)/g)) {
            said.add(decoded(body ?? new RegExp(`\\b${name} = "((?:[^"\\\\]|\\\\.)*)"`).exec(source)[1]));
        }
    }
    const stores = /STORES\{([\s\S]*?)\};/.exec(readFileSync(new URL('clearing.cpp', PREVIEW), 'utf8'))[1];
    for (const [, name] of stores.matchAll(/\{"\w+", "([^"]+)"\}/g)) said.add(name);
    // Java's saidList picks one of the two that words.cpp says.
    assert.deepEqual([...NATIVE_WORDS].sort(), [...said].sort());
});

test('what the system shows is in every language of the app', () => {
    for (const [name, english] of Object.entries(SYSTEM_TEXTS)) {
        const texts = systemText(name);
        assert.deepEqual(Object.keys(texts).sort(), LANGUAGES.map(({ code }) => code).sort(), name);
        assert.equal(texts.en, english);
        for (const code of CODES) {
            assert.ok(texts[code], `${name} in ${code}`);
            assert.notEqual(texts[code], english, `${name} in ${code}`);
        }
    }
});

test('the page shows the language set last, its counts by its own rule', async () => {
    await setLanguage('tr');
    assert.equal(i18n.lang, 'tr');
    assert.equal(t('Settings'), 'Ayarlar');
    assert.equal(t('{name} was signed out.', { name: 'ada' }), 'ada hesabının oturumu kapatıldı.');
    assert.equal(t('a text of no catalog'), 'a text of no catalog');
    assert.deepEqual(rich('Run {command} now', { command: 1 }), ['Run ', 1, ' now']);
    const left = { one: '{count} compile left today', other: '{count} compiles left today' };
    assert.equal(counted(1, left), 'Bugün 1 derleme kaldı');
    const loading = [setLanguage('de'), setLanguage(DEFAULT_LANGUAGE)];
    await Promise.all(loading);
    assert.equal(i18n.lang, DEFAULT_LANGUAGE);
    assert.equal(counted(1, left), '1 compile left today');
    assert.equal(counted(2, left), '2 compiles left today');
});

test('the native code gets every word in the language, each value of a right-to-left one a run of its own', async () => {
    await setLanguage('ar');
    const { language, words: given } = nativeWords();
    assert.equal(language, 'ar');
    assert.deepEqual(Object.keys(given), [...NATIVE_WORDS]);
    assert.match(given['on {address}'], /\u2068\{address\}\u2069/);
    await setLanguage('tr');
    assert.doesNotMatch(nativeWords().words['on {address}'], /[\u2068\u2069]/);
    await setLanguage(DEFAULT_LANGUAGE);
    assert.equal(nativeWords().words['on {address}'], 'on {address}');
});
