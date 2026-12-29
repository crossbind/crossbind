import { test } from 'node:test';
import assert from 'node:assert/strict';
import { readdirSync, readFileSync } from 'node:fs';
import extensionsCatalog from '../generated/extensions-catalog.js';
import {
    HERO_HEADLINE, OG_IMAGE_ALT, ogImagePath, SITE_DESCRIPTION, SITE_TITLE,
} from '../src/data.js';
import { GUIDE_SECTIONS } from '../src/guide/nav.js';
import { REFERENCE_SECTIONS } from '../src/reference/nav.js';
import { extensionBlocks } from '../src/guide/pages/apps.js';
import { formatPublishedAt } from '../src/changelog/format.js';
import {
    catalogOf, DEFAULT_LANGUAGE, directionOf, fill, fillIn, formOf, hasPluralForms, hreflangsOf, isIndexed, isSingular, isTranslated, LANGUAGES, loadLanguages, localeOf,
    localizePage, localizePath, pathIn, plural, pluralCategoriesOf, separatorsOf, sitemapRoutes, splitLanguage, translate, translateCount, translatedRoutes,
} from '../src/i18n/index.js';
import { RELEASE } from '../src/release.js';
import { searchGuide } from '../src/guide/search.js';
import { findSitePage, SITE_PAGES, SITE_ROUTES } from '../src/site-pages.js';
import { PACKAGES } from '../../tooling/playground/compiler/packages.js';
import { SAMPLE_LIST } from '../../tooling/learn/src/sampleList.js';
import { APP_LIST } from '../src/apps/appList.js';
import { examplePages } from '../src/pages/examples.js';
import portsCatalog from '../generated/ports-catalog.js';
import { PLAYGROUND_LANGUAGES } from '../../tooling/cloud-contracts/account.js';
import { errors } from '../../tooling/cloud-contracts/playground.js';
// What a translation has to carry over unchanged, as scripts/site/i18n.mjs checks before it writes one: placeholders,
// inline code and link targets. And the counts' nouns the site marks, and a literal's string, as the tool reads them.
import { keptParts, pluralsIn, siteSources, unquote } from '../../scripts/site/i18n.mjs';

await loadLanguages();

// The Samples menu opens leftwards from its button, so a sample's title has room for this many characters
// (tooling/learn/src/sampleList.js), in every language.
const SAMPLE_TITLE_MAX = 21;

// Every source file but the catalogs themselves, the site's and @crossbind/learn's, but for the samples, which are code.
const SOURCES = siteSources();

// The public service catalog and the compiler's literal validation errors.
const read = (path) => readFileSync(new URL(path, import.meta.url), 'utf8');
const validation = read('../../tooling/playground/compiler/validate.js');
const SERVICE_MESSAGES = [...new Set([
    ...Object.values(errors),
    ...[...validation.matchAll(/new InvalidRequest\('((?:\\.|[^'\\\n])*)'\)/g)].map(([, body]) => body.replace(/\\(.)/g, '$1')),
])];

// What the site marks for translation: t('…'), msg('…') and fill('…') with a plain literal, and translate(lang, '…');
// the head's strings are built from constants, so they come in by name. A marked string holds whether or not this
// release shows it: the sentence a stable release says, or a row only a published package brings.
const MARKED = /\b(?:t|msg|fill)\(\s*(['"])((?:\\.|(?!\1).)*)\1|\btranslate\([^,()]+,\s*(['"])((?:\\.|(?!\3).)*)\3/g;
const PLAIN = new Set([...SOURCES.join('\n').matchAll(MARKED)].map((m) => unquote(m[2] ?? m[4])));
// A count's noun, plural('{count} file', '{count} files'): its English singular and plural.
const PLURALS = pluralsIn(SOURCES.join('\n'));
const SINGULARS = new Set(PLURALS.map(({ one }) => one));
const marked = new Set([
    ...PLAIN,
    ...PLURALS.flatMap(({ one, other }) => [one, other]),
    SITE_TITLE,
    SITE_DESCRIPTION,
    OG_IMAGE_ALT,
]);
// What a language's catalogs hold: every marked string, but a count's English singular in a language that writes its
// plural forms, as the entry of the count's English plural holds every form.
const neededIn = (code) => (hasPluralForms(code) ? new Set([...marked].filter((text) => !SINGULARS.has(text))) : marked);

// The site's pages a language's entry stands for: the page, or for an entry ending in /*, it and every page under it.
const pagesOf = (entry) => (entry.endsWith('/*') ? SITE_ROUTES.filter((route) => route.startsWith(entry.slice(0, -1))) : [entry]);


for (const { code } of LANGUAGES.filter((language) => language.code !== DEFAULT_LANGUAGE)) {
    const {
        messages, pages, sections, ui, pageCatalogs, packages, playgroundPackages, samples, apps, appUi, playgroundService, portSummaries, runner,
    } = catalogOf(code);
    const catalogs = [
        ['ui', ui], ['packages', packages], ['playground packages', playgroundPackages], ['samples', samples], ['apps', apps], ['app ui', appUi],
        ['playground service', playgroundService], ['port summaries', portSummaries], ['runner', runner],
        ...Object.entries(pageCatalogs),
    ];

    const needed = neededIn(code);

    test(`every string the site marks for translation has its ${code} translation`, () => {
        assert.deepEqual([...needed].filter((text) => !Object.hasOwn(messages, text)), []);
    });

    test(`the ${code} frame catalog holds no string the site no longer marks`, () => {
        assert.deepEqual(Object.keys({ ...ui, ...runner }).filter((text) => !needed.has(text)), []);
    });

    test(`the ${code} demo apps' catalogs hold no string the apps no longer mark`, () => {
        assert.deepEqual(Object.keys(appUi).filter((text) => !needed.has(text)), []);
    });

    // A language that writes its plural forms holds a count's under its English plural, one for each of the language's
    // CLDR plural categories: { zero, one, two, few, many, other } in Arabic. Every other language holds a string for
    // the English singular and one for the plural.
    test(`each count's noun in ${code} has ${hasPluralForms(code) ? 'a form for each plural category' : 'its singular and plural'}`, () => {
        const categories = [...pluralCategoriesOf(localeOf(code))].sort();
        for (const { one, other } of PLURALS) {
            if (!hasPluralForms(code)) {
                assert.deepEqual([typeof messages[one], typeof messages[other]], ['string', 'string'], other);
                continue;
            }
            const forms = messages[other];
            assert.ok(forms && typeof forms === 'object', `"${other}" holds no forms`);
            assert.deepEqual(Object.keys(forms).sort(), categories, other);
            assert.ok(Object.values(forms).every((form) => typeof form === 'string' && form.trim()), other);
        }
    });

    test(`each ${code} translation keeps the placeholders, inline code and link targets of its English`, () => {
        for (const [, catalog] of catalogs) {
            for (const [english, own] of Object.entries(catalog)) {
                for (const form of typeof own === 'string' ? [own] : Object.values(own)) assert.deepEqual(keptParts(form), keptParts(english), english);
            }
        }
    });

    test(`a string in two ${code} catalogs has one translation`, () => {
        const seen = new Map();
        for (const [name, catalog] of catalogs) {
            for (const [english, own] of Object.entries(catalog)) {
                const [where, first] = seen.get(english) ?? [name, own];
                assert.deepEqual(own, first, `"${english}" in ${name} and ${where}`);
                seen.set(english, [where, first]);
            }
        }
    });

    // Cloudflare Pages answers a missing path with the nearest 404.html up its tree, so /<code>/… finds the language's.
    test(`${code} has its own not-found page, in its direction, which leads back to its home`, () => {
        const html = readFileSync(new URL(`../public/${code}/404.html`, import.meta.url), 'utf8');
        assert.match(html, new RegExp(`<html lang="${code}"${directionOf(code) ? ` dir="${directionOf(code)}"` : ''}>`));
        assert.match(html, /<title>[^<]+ · crossbind<\/title>/);
        assert.doesNotMatch(html, /<title>Not found · crossbind<\/title>/);
        assert.match(html, new RegExp(`<a href="/${code}/">`));
    });

    test(`every ${code} page is a page of the site`, () => {
        for (const page of pages) assert.ok(page === '/' || pagesOf(page).some((path) => findSitePage(path)), page);
    });

    // A reader stays in the language: with every page of the site in it, no link, menu entry or search result of a page
    // in it falls back to the English page. scripts/site/check-site-links.mjs checks the links the build writes.
    test(`every page of the site is in ${code}, so a link of a ${code} page never leads to an English one`, () => {
        assert.deepEqual(['/', ...SITE_ROUTES].filter((route) => !isTranslated(code, route)), []);
    });

    test(`a search in ${code} finds pages in ${code} alone`, () => {
        const hrefs = new Set(SITE_PAGES.flatMap((page) => searchGuide(localizePage(code, page).title, code)).map((hit) => hit.href));
        assert.ok(hrefs.size > SITE_PAGES.length);
        assert.deepEqual([...hrefs].filter((href) => !href.startsWith(`/${code}/`)), []);
    });

    // A page reads whole in the language or not at all: localizePage walks it as the site renders it, with this
    // release's data, and each page an entry ending in /* stands for. A key none of them uses has to be a marked string
    // another release shows.
    for (const [path, catalog] of Object.entries(pageCatalogs)) {
        test(`${path} reads whole in ${code}, and its catalog holds nothing the page lacks`, () => {
            const missing = new Set();
            const unknown = new Set();
            const used = new Set();
            for (const page of pagesOf(path)) {
                localizePage(code, findSitePage(page), {
                    missing: (text) => missing.add(text),
                    unknown: (field) => unknown.add(field),
                    used: (key) => used.add(key),
                });
            }
            assert.deepEqual([...missing], []);
            assert.deepEqual([...unknown], []);
            assert.deepEqual(Object.keys(catalog).filter((english) => !used.has(english) && !needed.has(english)), []);
        });
    }

    // An app has its page only where its library's module was built into the site, which CI's site has none of.
    test(`every app's own page reads whole in ${code}`, () => {
        const missing = new Set();
        const unknown = new Set();
        for (const page of examplePages(APP_LIST)) {
            localizePage(code, page, { missing: (text) => missing.add(text), unknown: (field) => unknown.add(field) });
        }
        assert.deepEqual([...missing], []);
        assert.deepEqual([...unknown], []);
    });

    // Whether npm serves an extension yet is the release's; what it says of itself is the repository's.
    test(`every extension the Apps guide can list says what it is in ${code}, and no other`, () => {
        const summaries = extensionsCatalog.extensions.map(({ summary }) => summary);
        assert.deepEqual(summaries.filter((summary) => !Object.hasOwn(packages, summary)), []);
        assert.deepEqual(Object.keys(packages).filter((summary) => !summaries.includes(summary)), []);
    });

    test(`every playground sample has its title in ${code}, short enough for the Samples menu`, () => {
        const titles = SAMPLE_LIST.map(({ title }) => title);
        assert.deepEqual(titles.filter((title) => !Object.hasOwn(samples, title)), []);
        assert.deepEqual(Object.keys(samples).filter((title) => !titles.includes(title)), []);
        assert.deepEqual(Object.values(samples).filter((title) => title.length > SAMPLE_TITLE_MAX), []);
    });

    test(`every package the playground offers says what it is in ${code}, and no other`, () => {
        const summaries = PACKAGES.map(({ summary }) => summary);
        assert.deepEqual(summaries.filter((summary) => !Object.hasOwn(playgroundPackages, summary)), []);
        assert.deepEqual(Object.keys(playgroundPackages).filter((summary) => !summaries.includes(summary)), []);
    });

    // What a library is comes from the ports catalog, the same in every release.
    test(`every library says what it is in ${code}, and no other`, () => {
        const summaries = portsCatalog.ports.map(({ summary }) => summary);
        assert.deepEqual(summaries.filter((summary) => !Object.hasOwn(portSummaries, summary)), []);
        assert.deepEqual(Object.keys(portSummaries).filter((summary) => !summaries.includes(summary)), []);
    });

    // An app is listed where the site was built with its library's module, so its title is checked against the list.
    test(`every demo app has its title in ${code}, and no other`, () => {
        const titles = APP_LIST.map(({ title }) => title);
        assert.deepEqual(titles.filter((title) => !Object.hasOwn(apps, title)), []);
        assert.deepEqual(Object.keys(apps).filter((title) => !titles.includes(title)), []);
    });

    test(`every message the playground service answers with has its ${code} translation, and no other`, () => {
        assert.deepEqual(SERVICE_MESSAGES.filter((text) => !Object.hasOwn(playgroundService, text)), []);
        assert.deepEqual(Object.keys(playgroundService).filter((text) => !SERVICE_MESSAGES.includes(text)), []);
    });

    test(`every sidebar group of the guide and the reference has its ${code} name`, () => {
        const labels = [...GUIDE_SECTIONS, ...REFERENCE_SECTIONS].map(({ label }) => label);
        assert.deepEqual(labels.filter((label) => !Object.hasOwn(sections, label)), []);
        assert.deepEqual(Object.keys(sections).filter((label) => !labels.includes(label)), []);
    });
}

// The language menu (LanguageMenu.jsx) lists LANGUAGES in order: English, then each language by its own name as
// Intl.Collator('und') sorts it, so no reader's language decides the order.
test('the language menu lists English first, then the other languages by their own names', () => {
    const [first, ...rest] = LANGUAGES.map(({ name }) => name);
    assert.equal(first, 'English');
    assert.deepEqual(rest, [...rest].sort(new Intl.Collator('und').compare));
});

// Chinese has pages for two regions, so each gives Google a catch-all for its readers in the others, as Google asks:
// zh-Hant takes a Traditional Chinese reader in Hong Kong to /zh-TW/. A catch-all names its pages' language and script,
// and is no language of the site's own.
test("a language's pages answer to its code and its catch-all, of the same language and script", () => {
    assert.deepEqual(hreflangsOf('zh-TW'), ['zh-TW', 'zh-Hant']);
    assert.deepEqual(hreflangsOf('zh-CN'), ['zh-CN', 'zh-Hans']);
    assert.deepEqual(hreflangsOf('tr'), ['tr']);
    for (const { code, catchall } of LANGUAGES.filter((language) => language.catchall)) {
        const pages = new Intl.Locale(code).maximize();
        const general = new Intl.Locale(catchall).maximize();
        assert.deepEqual([general.language, general.script], [pages.language, pages.script], `${catchall} for ${code}`);
        assert.ok(!LANGUAGES.some((language) => language.code === catchall), `${catchall} is a language of the site`);
    }
});

// A language whose script runs from the right lays its pages out from the right: `dir: 'rtl'` in LANGUAGES, which the
// prerenderer writes beside <html lang>. A left-to-right language names no direction.
test('a language is right-to-left exactly where its script is, and a left-to-right one names no direction', () => {
    for (const { code, locale } of LANGUAGES) {
        const script = new Intl.Locale(locale).getTextInfo().direction;
        assert.equal(directionOf(code), script === 'rtl' ? 'rtl' : undefined, code);
    }
});

// A language's pages show the share image in its words (main.jsx), at the size index.html states.
test('every language has its share image, 1200 by 630', () => {
    for (const { code } of LANGUAGES) {
        const png = readFileSync(new URL(`../public${ogImagePath(code)}`, import.meta.url));
        assert.deepEqual([png.readUInt32BE(16), png.readUInt32BE(20)], [1200, 630], code);
    }
});

for (const [code, language] of [['de', 'German'], ['es', 'Spanish'], ['fr', 'French'], ['pt-BR', 'Brazilian Portuguese'], ['tr', 'Turkish'], ['ar', 'Arabic'], ['id', 'Indonesian'], ['ru', 'Russian'], ['ko', 'Korean'], ['vi', 'Vietnamese'], ['it', 'Italian'], ['pl', 'Polish']]) {
    test(`the ${language} headline, page title and share image text say the same thing`, () => {
        const messages = catalogOf(code).messages;
        const headline = messages[HERO_HEADLINE].replace(/\n/g, ' ');
        assert.equal(messages[SITE_TITLE], `crossbind · ${headline}`);
        assert.equal(messages[OG_IMAGE_ALT], `crossbind${code === 'fr' ? '\u00a0' : ''}: ${headline}`);
    });
}

// Chinese and Japanese put no space between their words, so the headline's two parts join with none; a space beside a
// Latin word stays, as in "JavaScript 应用".
for (const [code, language] of [['zh-CN', 'Simplified Chinese'], ['zh-TW', 'Traditional Chinese'], ['ja', 'Japanese']]) {
    test(`the ${language} headline, page title and share image text say the same thing`, () => {
        const messages = catalogOf(code).messages;
        const headline = messages[HERO_HEADLINE].replace(/\n/g, '');
        assert.equal(messages[SITE_TITLE], `crossbind · ${headline}`);
        assert.equal(messages[OG_IMAGE_ALT], `crossbind：${headline}`);
    });
}

test("a sign-in from a translated playground comes back to it: crossbind cloud knows every language the site has", () => {
    const translated = LANGUAGES.map(({ code }) => code).filter((code) => code !== DEFAULT_LANGUAGE);
    assert.deepEqual([...PLAYGROUND_LANGUAGES].sort(), translated.sort());
});

// Each language's words are a chunk of their own, loaded with a page in the language, so an English reader downloads
// none: the module every page imports names a catalog only in a dynamic import().
test('no catalog is in the bundle every page loads: each language is imported only when a page in it renders', () => {
    const source = read('../src/i18n/index.js');
    assert.deepEqual([...source.matchAll(/^(?:import|export)\b[^;]*? from '([^']+)';/gm)].map(([, from]) => from), Array(2).fill('../../../tooling/learn/src/i18n/languages.js'));
    assert.doesNotMatch(readFileSync(new URL('../../tooling/learn/src/i18n/languages.js', import.meta.url), 'utf8'), /^import\b/m);
    for (const { code } of LANGUAGES.filter((language) => language.code !== DEFAULT_LANGUAGE)) {
        assert.match(source, new RegExp(`(?:^|[\\s{,])['"]?${code}['"]?: \\(\\) => import\\('\\./${code}/index\\.js'\\)`, 'm'));
    }
});

// The navbar's own links are data, as its menus' items are: each label is marked and shown through t(), so it reads in
// the page's language (a plain label kept "Playground" on every Turkish page).
test("the navbar's links read in the page's language: each label is marked and shown through t()", () => {
    const nav = read('../src/components/Nav.jsx');
    const links = nav.match(/^const LINKS = \[\n([\s\S]*?)^\];/m)[1];
    const labels = [...links.matchAll(/\blabel: ([^,}]+)/g)].map(([, label]) => label.trim());
    assert.ok(labels.length > 0, 'Nav.jsx has no LINKS labels');
    assert.deepEqual(labels.filter((label) => !/^msg\('/.test(label)), []);
    assert.match(nav, /\{t\(link\.label\)\}/);
});

// A page renders from its address without the slash (scripts/site/prerender-pages.mjs), and the language menu links
// it in each language: with the slash every page's address has, so the link opens the page, not a redirect to it.
test("a page's address in a language ends in the slash every page's address has", () => {
    assert.equal(pathIn('tr', '/guide/quick-start'), '/tr/guide/quick-start/');
    assert.equal(pathIn('tr', '/guide/quick-start/'), '/tr/guide/quick-start/');
    assert.equal(pathIn('en', '/guide/quick-start'), '/guide/quick-start/');
    assert.equal(pathIn('tr', '/'), '/tr/');
    assert.equal(pathIn('en', '/'), '/');
});

// A reader types ' or ’ as their keyboard gives it (a phone's keyboard gives ’), and a page writes either: French ’,
// English '. The guide's search reads them alike.
test("the guide's search reads ' and ’ alike", () => {
    const hrefs = (query, lang) => searchGuide(query, lang).map(({ href }) => href);
    for (const [lang, typed, written] of [['fr', "d'exécution", 'd’exécution'], ['en', 'app’s', "app's"]]) {
        assert.ok(hrefs(written, lang).length > 0, written);
        assert.deepEqual(hrefs(typed, lang), hrefs(written, lang), typed);
    }
});

test('a language prefix splits off the path, and an English path has none', () => {
    assert.deepEqual(splitLanguage('/tr/'), { lang: 'tr', path: '/' });
    assert.deepEqual(splitLanguage('/tr'), { lang: 'tr', path: '/' });
    assert.deepEqual(splitLanguage('/tr/guide/quick-start/'), { lang: 'tr', path: '/guide/quick-start/' });
    assert.deepEqual(splitLanguage('/guide/quick-start/'), { lang: 'en', path: '/guide/quick-start/' });
    assert.deepEqual(splitLanguage('/tracks/'), { lang: 'en', path: '/tracks/' });
});

test("a link stays in the page's language only where its target is translated", () => {
    assert.equal(localizePath('tr', '/'), '/tr/');
    assert.equal(localizePath('tr', '/no-such-page/'), '/no-such-page/');
    assert.equal(localizePath('tr', 'https://github.com/crossbind/crossbind'), 'https://github.com/crossbind/crossbind');
    assert.equal(localizePath('en', '/'), '/');
    assert.ok(translatedRoutes(SITE_ROUTES).includes('/tr/'));
});

test('an entry ending in /* puts its page and every page under it in the language, and no page beside them', () => {
    const packages = SITE_ROUTES.filter((route) => route.startsWith('/packages/'));
    assert.ok(packages.length > 1);
    assert.deepEqual(packages.filter((route) => !isTranslated('tr', route)), []);
    assert.equal(isTranslated('tr', '/packagesx/'), false);
    assert.ok(translatedRoutes(SITE_ROUTES).includes(`/tr${packages.at(-1)}`));
});

test('a translated package page is built but kept from search engines, and its English page is not', () => {
    const packages = SITE_ROUTES.filter((route) => route.startsWith('/packages/'));
    const translated = LANGUAGES.filter(({ code }) => code !== DEFAULT_LANGUAGE);
    assert.deepEqual(packages.filter((route) => !isIndexed(DEFAULT_LANGUAGE, route)), []);
    for (const { code } of translated) {
        assert.deepEqual(packages.filter((route) => isIndexed(code, route)), []);
        assert.ok(isIndexed(code, '/guide/quick-start/'));
        assert.ok(isIndexed(code, '/packagesx/'));
    }

    const built = ['/', ...SITE_ROUTES, ...translatedRoutes(SITE_ROUTES)];
    const listed = sitemapRoutes(SITE_ROUTES);
    assert.deepEqual(built.filter((route) => !listed.includes(route)), translated.flatMap(({ code }) => packages.map((route) => `/${code}${route}`)));
    assert.deepEqual(listed.filter((route) => !built.includes(route)), []);
});

test('a sentence that names the current release keeps one translation across releases, and shows the release', () => {
    const versions = localizePage('tr', findSitePage('/guide/quick-start/')).blocks.find((block) => block.type === 'callout' && block.text.includes('npm'));
    assert.ok(versions.text.includes(`\`crossbind@${RELEASE.version}\``), versions.text);
    assert.doesNotMatch(versions.text, /\{\w+\}/);
});

test('a filled sentence is translated by its template, whatever fills it', () => {
    const page = { title: fill('{count} commands', { count: 7 }) };
    assert.equal(page.title, '7 commands');
    assert.equal(localizePage('tr', page).title, '7 komut');
});

test("a published extension's line reads in Turkish, its summary included", () => {
    const [extension] = extensionsCatalog.extensions;
    const list = extensionBlocks([{ ...extension, version: '1.0.0' }]).find((block) => block.type === 'ul');
    const npm = `https://www.npmjs.com/package/${extension.name}`;
    assert.deepEqual(localizePage('tr', list).items, [`[${extension.name}](${npm}): ${catalogOf('tr').packages[extension.summary]}`]);
});

test("a list fills its place separated the language's way: by commas, and by 、 in Chinese and Japanese", () => {
    const platforms = ['Web', 'Android', 'iOS'];
    assert.equal(translate('en', '{platforms}', { platforms }), 'Web, Android, iOS');
    assert.equal(translate('zh-CN', '{platforms}', { platforms }), 'Web、Android、iOS');
    assert.equal(translate('zh-TW', '{platforms}', { platforms }), 'Web、Android、iOS');
    assert.equal(translate('ja', '{platforms}', { platforms }), 'Web、Android、iOS');
});

test("a label and its value join the language's way: French's colon after a no-break space, ： in Chinese and Japanese", () => {
    assert.deepEqual(['en', 'de', 'fr', 'ja', 'zh-CN', 'zh-TW'].map((lang) => separatorsOf(lang).colon), [': ', ': ', '\u00a0: ', '：', '：', '：']);
});

// What a demo shows joined from parts takes the language's separators (separatorsOf), never English commas, semicolons,
// colons or full stops: Chinese lists by 、. Kept as written: SQL's column list (sqlite3) and PROJ's English axes (proj).
test("the demo apps join what they show by the language's separators", () => {
    const kept = { 'sqlite3.jsx': 1, 'proj.jsx': 2 };
    const apps = new URL('../src/apps/', import.meta.url);
    const joined = readdirSync(apps, { recursive: true })
        .filter((file) => /\.jsx?$/.test(file))
        .map((file) => [file, readFileSync(new URL(file, apps), 'utf8').match(/\.join\('[,;] '\)|\}[,.;:] \$\{|`: \$\{/g)?.length ?? 0])
        .filter(([file, count]) => count !== (kept[file] ?? 0));
    assert.deepEqual(joined, []);
});

test('a translation fills its placeholders, and an English string stays as written', () => {
    assert.equal(translate('tr', '{count} prebuilt libraries', { count: 16 }), '16 hazır kütüphane');
    assert.equal(translate('en', '{count} prebuilt libraries', { count: 16 }), '16 prebuilt libraries');
});

// The marks around a value filled into a sentence on a right-to-left page: U+2068 and U+2069.
const [FSI, PDI] = ['\u2068', '\u2069'];

test("on a right-to-left page a filled-in value is a run of its own, a list's items each; in inline code or an address it stays bare", () => {
    const text = 'Run `npm i @crossbind/extension-{name}` from [{name}](/ports/{name}/) on {platforms}';
    const values = { name: 'curl', platforms: ['Web', 'iOS'] };

    assert.equal(fillIn(text, values, 'ar', 'rtl'), `Run \`npm i @crossbind/extension-curl\` from [${FSI}curl${PDI}](/ports/curl/) on ${FSI}Web${PDI}، ${FSI}iOS${PDI}`);
    assert.equal(fillIn(text, values, 'en'), 'Run `npm i @crossbind/extension-curl` from [curl](/ports/curl/) on Web, iOS');
});

// A code block's file name (.github/workflows/winget.yml, C++) is never translated: on a right-to-left page it reads left
// to right, as the code under it does, or its leading point and trailing signs move to its other end.
test('on a right-to-left page a code block names its file left to right', () => {
    const docCode = readFileSync(new URL('../src/guide/DocCode.jsx', import.meta.url), 'utf8');
    assert.match(docCode, /<span className="ltr" style=\{\{[^}]*\}\}\s*>\s*\{file\}/);
});

test("a count takes its noun's singular by the language's own rule", () => {
    assert.deepEqual([0, 1, 2, 1.5].map((count) => isSingular('en', count)), [false, true, false, false]);
    assert.deepEqual([0, 1, 2, 1.5].map((count) => isSingular('tr', count)), [false, true, false, false]);
    assert.deepEqual([0, 1, 2, 1.5].map((count) => isSingular('pt-BR', count)), [false, true, false, true]);
    assert.deepEqual([0, 1, 2, 1.5].map((count) => isSingular('ja', count)), [false, false, false, false]);
});

// French says "0 jour" and Brazilian Portuguese "1,5 hora": a count's noun goes through translateCount, never `=== 1`.
test("no page picks a count's noun by comparing the count with 1", () => {
    assert.deepEqual(SOURCES.flatMap((source) => source.match(/===\s*1\s*\?\s*(?:t\(|one\b)/g) ?? []), []);
});

// Every count picks its noun's form in one place: a page marks the noun with plural() and shows it through counted()
// (apps/controls.jsx) or translateCount, never by isSingular itself.
test('every count picks its form through translateCount: no page calls isSingular', () => {
    assert.ok(PLURALS.length > 30, `${PLURALS.length} counts' nouns`);
    assert.deepEqual(SOURCES.flatMap((source) => source.match(/^.*\bisSingular\(.*$/gm) ?? []), []);
});

// A language that writes its plural forms holds them under the English plural, an object a page cannot show as a
// string, so neither English string of a count's noun is one a page shows on its own.
test("a count's singular and plural are marked by plural() alone", () => {
    assert.deepEqual(PLURALS.flatMap(({ one, other }) => [one, other]).filter((text) => PLAIN.has(text)), []);
});

test("a count's noun takes its singular or plural through translateCount, by the language's own rule", () => {
    const days = plural('{count} day', '{count} days');
    assert.deepEqual(['en', 'fr', 'pt-BR', 'ja'].map((lang) => translateCount(lang, 0, days, { count: 0 })), ['0 days', '0 jour', '0 dias', '0 日']);
    assert.equal(translateCount('pt-BR', 1.5, days, { count: '1,5' }), '1,5 dia');
    assert.equal(translateCount('en', 1, days, { count: 1 }), '1 day');
});

// French, Spanish, Italian and Brazilian Portuguese have CLDR's "many" too, for round millions, and keep their two forms.
test('a language writes its plural forms only where it opts in: French keeps two, though CLDR gives it a "many"', () => {
    assert.ok(pluralCategoriesOf(localeOf('fr')).includes('many'));
    assert.deepEqual(['de', 'es', 'fr', 'id', 'it', 'pt-BR', 'tr', 'vi', 'ja', 'ko', 'zh-CN', 'zh-TW'].filter(hasPluralForms), []);
});

// A fixture with Arabic's six categories, as CLDR gives them: no catalog.
test("a language that writes its plural forms takes the form of the count's category, and never another's", () => {
    const categories = ['zero', 'one', 'two', 'few', 'many', 'other'];
    const forms = Object.fromEntries(categories.map((category) => [category, `${category} {count}`]));
    assert.deepEqual(
        [0, 1, 2, 3, 11, 100].map((count) => formOf(forms, 'ar', count)),
        categories.map((category) => `${category} {count}`),
    );
    assert.equal(formOf(forms, 'ar', 1.5), 'other {count}');
    assert.throws(() => formOf({ one: '{count}', other: '{count}' }, 'ar', 2), /"two"/);
});

test('a value that is a function of the language fills in words of the language it fills: a date', () => {
    const page = { title: fill('{date}', { date: (lang) => formatPublishedAt('2026-11-30T12:00:00Z', lang) }) };
    assert.equal(page.title, '30 November 2026');
    assert.equal(localizePage('tr', page).title, '30 Kasım 2026');
});

test('a block marked verbatim keeps its words in every language, as a version alone does', () => {
    const page = {
        blocks: [
            { type: 'h2', text: 'v2.0.0-beta.84' },
            { type: 'ul', verbatim: true, items: ['Fixes the build [abc1234](https://github.com/crossbind/crossbind/commit/abc1234)'] },
        ],
    };
    const missing = [];
    assert.deepEqual(localizePage('tr', page, { missing: (text) => missing.push(text) }).blocks, page.blocks);
    assert.deepEqual(missing, []);
});

test('a page that carries its blocks in a language shows those in it, and its own in English', () => {
    const page = { blocks: [{ type: 'p', text: 'English.' }], blocksIn: (lang) => ({ tr: [{ type: 'p', text: 'Türkçe.', verbatim: true }] })[lang] };
    assert.deepEqual(localizePage('tr', page).blocks, [{ type: 'p', text: 'Türkçe.', verbatim: true }]);
    assert.equal(localizePage('en', page), page);
});
