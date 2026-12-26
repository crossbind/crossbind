import { execFileSync } from 'node:child_process';
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath, pathToFileURL } from 'node:url';
import { parseReleaseNotes } from '../release/release-lib.mjs';
import { CHANGELOG_FILE, NOTES_DIRECTORY, sectionHash, splitChangelog } from '../release/render-changelog.mjs';

// Adds a language to crossbind.dev, or brings one up to date. A language mirrors the reference language's catalogs
// (src/i18n/<code>/ in landing, tooling/learn and app), file for file and key for key, and translates every changelog section
// (releases/crossbind/<code>/<version>.md). docs/playbooks/adding-a-site-language.md walks through it.
//
//   status <code>                   what the language still lacks: strings, notes and the wiring
//   keys <code> <catalog>           the English a catalog of the language lacks, a JSON array in the reference's order;
//                                   in a language that writes its plural forms, a count's plural as { key, forms }
//   write <code> <catalog> <json>   writes that array's translations (null keeps a string as written, an object of
//                                   forms stands for a { key, forms }) into the catalog
//   notes <code> <dir>              writes each changelog section the language lacks, in English, to <dir>/<version>.md
//   note <code> <file or dir>       writes translated sections, "summary: ..." then the body, as the language's notes
//   scaffold <code>                 starts a language: its index modules, GLOSSARY.md and 404 page

const REPOSITORY_ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..', '..');
const LANDING = path.join(REPOSITORY_ROOT, 'landing');
const I18N = path.join(LANDING, 'src', 'i18n');
// The catalogs of a language: the site's, @crossbind/learn's, which the site and the crossbind app share, and the app's own.
const ROOTS = [I18N, path.join(REPOSITORY_ROOT, 'tooling', 'learn', 'src', 'i18n'), path.join(REPOSITORY_ROOT, 'app', 'src', 'i18n')];
// The complete language a new one mirrors: its catalogs hold every string the site marks (landing/test/i18n.test.mjs).
export const REFERENCE = 'tr';
// A language as the site's folders and addresses name it, the form scripts/site/prepare-site.mjs reads: tr, zh-CN.
const CODE = /^[a-z]{2}(?:-[A-Z]{2})?$/;
// Catalogs and notes wrap at this width, as the rest of the site's sources do.
const WIDTH = 120;

const log = (message) => process.stderr.write(`${message}\n`);
const relative = (file) => path.relative(REPOSITORY_ROOT, file);
const wordsIn = (texts) => texts.reduce((count, text) => count + text.split(/\s+/).filter(Boolean).length, 0);

// A language's name in English, for the comments its files carry: Turkish, Chinese (China).
export const nameOf = (code) => new Intl.DisplayNames(['en'], { type: 'language' }).of(code);

// What a translation carries over from its English unchanged: its placeholders, inline code and link targets.
export const keptParts = (text) =>
    [
        ...[...text.matchAll(/\{\w+\}/g)].map(([part]) => part),
        ...[...text.matchAll(/`[^`]+`/g)].map(([part]) => part),
        ...[...text.matchAll(/\]\(([^)]+)\)/g)].map(([, target]) => target),
    ].sort();

// Why a translation cannot stand for its English, or null when it can.
export function problemOf(english, translation) {
    if (typeof translation !== 'string' || !translation.trim()) return 'is empty';
    const expected = keptParts(english).join(' ');
    const actual = keptParts(translation).join(' ');
    return actual === expected ? null : `keeps "${actual}" of "${expected}"`;
}

// A literal's body as the string it writes, its escapes read as JSON reads them: an escaped single quote is a single
// quote, and a double quote it holds bare, as a single-quoted literal may, is escaped.
export const unquote = (body) =>
    JSON.parse(
        `"${body.replace(/\\(.)|"/g, (whole, escaped) => {
            if (escaped === undefined) return '\\"';
            return escaped === "'" ? "'" : whole;
        })}"`,
    );

// A count's noun as a page marks it, plural('{count} file', '{count} files') (tooling/learn/src/i18n/languages.js): its English
// singular and plural.
const PLURAL = /\bplural\(\s*(['"])((?:\\.|(?!\1).)*)\1\s*,\s*(['"])((?:\\.|(?!\3).)*)\3\s*,?\s*\)/g;
export const pluralsIn = (source) => [...source.matchAll(PLURAL)].map((match) => ({ one: unquote(match[2]), other: unquote(match[4]) }));

// The site's sources and @crossbind/learn's (the playground's and the tutorial's words): every .js and .jsx file but the
// catalogs themselves and the samples, which are code. landing/test/i18n.test.mjs reads what they mark.
const sourcesIn = (dir) =>
    fs.readdirSync(dir, { withFileTypes: true }).flatMap((entry) => {
        if (entry.isDirectory()) return ['i18n', 'samples'].includes(entry.name) ? [] : sourcesIn(path.join(dir, entry.name));
        return /\.jsx?$/.test(entry.name) ? [fs.readFileSync(path.join(dir, entry.name), 'utf8')] : [];
    });
export function siteSources() {
    return [path.join(LANDING, 'src'), path.join(REPOSITORY_ROOT, 'tooling', 'learn', 'src')].flatMap(sourcesIn);
}

// The crossbind app's sources, whose words app/test/i18n.test.mjs reads.
export const appSources = () => sourcesIn(path.join(REPOSITORY_ROOT, 'app', 'src'));

// Why an entry cannot stand for a count's English plural in a language that writes its plural forms, or null when it
// can: an object with a form for each of the language's CLDR plural categories and no other, each keeping the
// English's placeholders, inline code and link targets.
export function formsProblemOf(english, forms, categories) {
    if (!forms || typeof forms !== 'object' || Array.isArray(forms)) return `is not an object of its forms: ${categories.join(', ')}`;
    const lacking = categories.filter((category) => !Object.hasOwn(forms, category));
    if (lacking.length) return `lacks its ${lacking.join(', ')} form${lacking.length > 1 ? 's' : ''}`;
    const extra = Object.keys(forms).filter((category) => !categories.includes(category));
    if (extra.length) return `has a ${extra.join(', ')} form, which the language lacks`;
    for (const category of categories) {
        const problem = problemOf(english, forms[category]);
        if (problem) return `its ${category} form ${problem}`;
    }
    return null;
}

// The keys a language's catalog holds, in the reference's order: every key of the reference's, but where the language
// writes its plural forms (`categories`), a count's English singular, as the entry of its plural holds every form.
export function neededKeysOf(referenceKeys, { plurals = [], categories } = {}) {
    if (!categories) return referenceKeys;
    const singulars = new Set(plurals.map(({ one }) => one));
    return referenceKeys.filter((key) => !singulars.has(key));
}

// What a language's catalog lacks of the keys it holds: a key with no entry, and where the language writes its plural
// forms, a count's English plural whose entry is not every form, as { key, forms }.
export function lackingOf(referenceKeys, own, forms = {}) {
    const others = new Set(forms.categories ? forms.plurals.map(({ other }) => other) : []);
    return neededKeysOf(referenceKeys, forms).flatMap((key) => {
        if (!others.has(key)) return Object.hasOwn(own, key) ? [] : [key];
        return formsProblemOf(key, own[key], forms.categories) ? [{ key, forms: forms.categories }] : [];
    });
}

// The strings a lacking list asks for: a key's, or one for each form a count's noun takes.
const textsOf = (lacking) => lacking.flatMap((item) => (typeof item === 'string' ? [item] : item.forms.map(() => item.key)));

// A character a reader cannot tell from a space, or cannot see at all (a no-break space, a soft hyphen, a direction
// mark), is written as its escape, so the catalog shows it.
const INVISIBLE = /(?! )[\p{Zs}\p{Zl}\p{Zp}\p{Cf}]/gu;
const escapeOf = (char) => {
    const point = char.codePointAt(0).toString(16);
    return point.length > 4 ? `\\u{${point}}` : `\\u${point.padStart(4, '0')}`;
};

// A string as a JavaScript literal: single quotes unless it holds one.
export function literal(text) {
    const body = text.replace(/\\/g, '\\\\').replace(/\n/g, '\\n').replace(INVISIBLE, escapeOf);
    if (!body.includes("'")) return `'${body}'`;
    if (!body.includes('"')) return `"${body}"`;
    return `'${body.replace(/'/g, "\\'")}'`;
}

const propertyOf = (key) => (/^[A-Za-z_$][\w$]*$/.test(key) ? key : literal(key));
// A count's forms are an object under its key, one level in.
const entryOf = ([key, value], indent = '    ') => {
    if (typeof value === 'object') {
        return [`${indent}${propertyOf(key)}: {`, ...Object.entries(value).map((form) => entryOf(form, `${indent}    `)), `${indent}},`].join('\n');
    }
    const line = `${indent}${propertyOf(key)}: ${literal(value)},`;
    return line.length <= WIDTH ? line : `${indent}${propertyOf(key)}:\n${indent}    ${literal(value)},`;
};

// A catalog module: its comment, then its strings, and a count's forms, keyed by the English.
export const renderCatalog = (header, entries) =>
    `${header ? `${header}\n` : ''}export default {\n${entries.map((entry) => entryOf(entry)).join('\n')}\n};\n`;

const commentOf = (source) => /^(?:\/\/.*\n)+/.exec(source)?.[0].trimEnd() ?? '';

// The reference catalog's comment, said of the language: "in Turkish" becomes "in Chinese (China)".
export const headerOf = (referenceSource, code) =>
    commentOf(referenceSource).replaceAll(nameOf(REFERENCE), nameOf(code)).replaceAll(`/${REFERENCE}/`, `/${code}/`);

// The catalog a language ends with: every key of the reference's, in its order, translated by the new translations or
// by the ones it had. A key the reference no longer has is dropped: its English changed or went.
export function mergeCatalog(referenceKeys, own, translations) {
    const lacking = referenceKeys.filter((key) => !Object.hasOwn(translations, key) && !Object.hasOwn(own, key));
    if (lacking.length) throw new Error(`${lacking.length} strings have no translation, the first: ${lacking[0]}`);
    return {
        entries: referenceKeys.map((key) => [key, Object.hasOwn(translations, key) ? translations[key] : own[key]]),
        dropped: Object.keys(own).filter((key) => !referenceKeys.includes(key)),
    };
}

function assertCode(code) {
    if (!CODE.test(code ?? '')) throw new Error(`"${code}" is not a language code the site takes, as tr or zh-CN.`);
    if (code === 'en' || code === REFERENCE) throw new Error(`${code} is the site's ${code === 'en' ? 'English' : 'reference language'}.`);
}

const modulesOf = (code) =>
    ROOTS.filter((root) => fs.existsSync(path.join(root, code))).flatMap((root) =>
        fs
            .readdirSync(path.join(root, code), { recursive: true })
            .map((name) => name.split(path.sep).join('/'))
            .filter((name) => name.endsWith('.js'))
            .sort()
            .map((name) => ({ root, name })),
    );

// A language's catalogs, by their path in its folder: every module but the index.js files that put them together.
const isIndex = ({ name }) => path.posix.basename(name) === 'index.js';
const catalogModulesOf = (code) => modulesOf(code).filter((module) => !isIndex(module));
const indexModulesOf = (code) => modulesOf(code).filter(isIndex);
export const catalogsOf = (code) => catalogModulesOf(code).map(({ name }) => name);
// A catalog's file, beside the reference's.
export function catalogFile(code, catalog) {
    const module = catalogModulesOf(REFERENCE).find(({ name }) => name === catalog);
    if (!module) throw new Error(`${catalog} is not one of ${REFERENCE}'s catalogs; status lists them.`);
    return path.join(module.root, code, catalog);
}

// A catalog's entry: a string, or a count's forms.
const isEntry = (value) =>
    typeof value === 'string' || (value && typeof value === 'object' && Object.values(value).every((form) => typeof form === 'string'));

async function readCatalog(code, catalog) {
    const file = catalogFile(code, catalog);
    if (!fs.existsSync(file)) return null;
    const { default: strings } = await import(pathToFileURL(file).href);
    if (!strings || typeof strings !== 'object' || !Object.values(strings).every(isEntry)) {
        throw new Error(`${relative(file)} is not a catalog: its default export is not an object of strings and counts' forms.`);
    }
    return strings;
}

// Where the language writes its plural forms (PLURAL_FORMS in tooling/learn/src/i18n/languages.js), its CLDR plural categories
// and the counts' nouns the site marks; else nothing, and a count's noun is a string for its singular and one for its
// plural.
async function formsOf(code) {
    const { hasPluralForms, pluralCategoriesOf } = await import(pathToFileURL(path.join(I18N, 'index.js')).href);
    return hasPluralForms(code) ? { categories: pluralCategoriesOf(code), plurals: pluralsIn([...siteSources(), ...appSources()].join('\n')) } : {};
}

// The keys a catalog of the language lacks, in the reference's order.
async function lackingKeys(code, catalog, forms) {
    const reference = await readCatalog(REFERENCE, catalog);
    const own = (await readCatalog(code, catalog)) ?? {};
    return { reference, own, lacking: lackingOf(Object.keys(reference), own, forms) };
}

async function keys(code, catalog) {
    assertCode(code);
    const { reference, lacking } = await lackingKeys(code, catalog, await formsOf(code));
    process.stdout.write(`${JSON.stringify(lacking, null, 1)}\n`);
    const asWritten = lacking.flatMap((key, index) => (reference[key] === key ? [index] : []));
    log(`${textsOf(lacking).length} strings, ${wordsIn(textsOf(lacking))} words, to translate in ${catalog}.`);
    if (asWritten.length) log(`${REFERENCE} keeps these as written (names, commands): ${asWritten.join(', ')}. null keeps one as written.`);
    if (lacking.some((item) => typeof item !== 'string')) {
        log("A { key, forms } takes an object with a form for each category, each keeping the English's placeholders.");
    }
}

async function write(code, catalog, file) {
    assertCode(code);
    const forms = await formsOf(code);
    const { reference, own, lacking } = await lackingKeys(code, catalog, forms);
    const values = JSON.parse(fs.readFileSync(file, 'utf8'));
    if (!Array.isArray(values) || values.length !== lacking.length) {
        throw new Error(
            `${catalog} lacks ${lacking.length} strings, and ${file} holds ${Array.isArray(values) ? values.length : 'no array of'} translations.`,
        );
    }
    const keyOf = (item) => (typeof item === 'string' ? item : item.key);
    const problems = lacking.flatMap((item, index) => {
        const problem = typeof item === 'string' ? problemOf(item, values[index] ?? item) : formsProblemOf(item.key, values[index], item.forms);
        return problem ? [`  ${index}: ${keyOf(item)}\n     ${problem}`] : [];
    });
    if (problems.length) {
        throw new Error(`${problems.length} translations lose their English's placeholders, code or links, or a form:\n${problems.join('\n')}`);
    }
    // A count's forms are written in the order of the language's categories.
    const translations = Object.fromEntries(
        lacking.map((item, index) => [
            keyOf(item),
            typeof item === 'string'
                ? (values[index] ?? item)
                : Object.fromEntries(item.forms.map((category) => [category, values[index][category]])),
        ]),
    );
    const { entries, dropped } = mergeCatalog(neededKeysOf(Object.keys(reference), forms), own, translations);
    const target = catalogFile(code, catalog);
    const header = fs.existsSync(target)
        ? commentOf(fs.readFileSync(target, 'utf8'))
        : headerOf(fs.readFileSync(catalogFile(REFERENCE, catalog), 'utf8'), code);
    fs.mkdirSync(path.dirname(target), { recursive: true });
    fs.writeFileSync(target, renderCatalog(header, entries));
    log(
        `${relative(target)}: ${lacking.length} strings written, ${entries.length} in all${dropped.length ? `, ${dropped.length} no longer used dropped` : ''}.`,
    );
}

// The changelog sections a language has no current translation of: missing, or translating an older English.
function sectionsToTranslate(code) {
    return splitChangelog(fs.readFileSync(CHANGELOG_FILE, 'utf8')).flatMap((section) => {
        const file = path.join(NOTES_DIRECTORY, code, `${section.version}.md`);
        const hash = sectionHash(section.body);
        if (!fs.existsSync(file)) return [{ ...section, hash, file, isStale: false }];
        const { metadata } = parseReleaseNotes(fs.readFileSync(file, 'utf8'), relative(file));
        return metadata.translates === hash ? [] : [{ ...section, hash, file, isStale: true }];
    });
}

// A section's English as `note` takes its translation back: the summary on one line, then the body, its headings at
// the note's level (CHANGELOG.md puts them one level under the version).
export function englishNote(body) {
    const [summary, ...rest] = body.split(/\n\s*\n/);
    return `summary: ${summary.replace(/\s*\n\s*/g, ' ')}\n\n${rest.join('\n\n').replace(/^###/gm, '##')}\n`;
}

function notes(code, dir) {
    assertCode(code);
    if (!dir) throw new Error('name a folder to write the sections in: notes <code> <dir>.');
    fs.mkdirSync(dir, { recursive: true });
    const sections = sectionsToTranslate(code);
    for (const section of sections) {
        fs.writeFileSync(path.join(dir, `${section.version}.md`), englishNote(section.body));
        log(`${section.version}: ${section.isStale ? `${relative(section.file)} translates an older English` : 'missing'}`);
    }
    log(`${sections.length} sections to translate in ${dir}. Translate each file in place, then: note ${code} ${dir}`);
}

// A prose line wrapped at WIDTH, an inline code span never split; a list item's lines hang under its text.
function wrapLine(line) {
    const bullet = /^(\s*)(?:[-*]|\d+\.)\s+/.exec(line);
    const lead = bullet ? bullet[0] : /^\s*/.exec(line)[0];
    const hang = bullet ? ' '.repeat(bullet[0].length) : lead;
    const body = line.slice(lead.length);
    if (line.length <= WIDTH || (body.split('`').length - 1) % 2 || body.includes('``')) return [line];
    const lines = [];
    let current = '';
    for (const token of body.match(/(?:`[^`]*`|[^\s`])+/g)) {
        const prefix = lines.length ? hang : lead;
        if (current && `${prefix}${current} ${token}`.length > WIDTH) {
            lines.push(prefix + current);
            current = token;
        } else {
            current = current ? `${current} ${token}` : token;
        }
    }
    lines.push((lines.length ? hang : lead) + current);
    return lines;
}

// A note's body with its prose wrapped; code blocks, headings, tables and quotes stay as they are.
export function wrapNote(body) {
    let isCode = false;
    return body
        .split('\n')
        .flatMap((line) => {
            const isFence = line.trimStart().startsWith('```');
            if (isFence) isCode = !isCode;
            if (isCode || isFence || /^\s*(#|\||>)/.test(line) || !line.trim()) return [line];
            return wrapLine(line);
        })
        .join('\n');
}

// A translated section as the language's note: the English note's frontmatter with the summary translated and
// `translates`, the hash of the English it translates. A section that is its summary alone says so in its body, which
// a note cannot leave empty.
export function renderNote({ version, summary, body, hash }) {
    const text = body.trim() ? wrapNote(body.trim()) : `<!-- The ${version} entry is its summary alone. -->`;
    return `---\npackage: crossbind\nversion: ${version}\nsummary: ${summary.trim()}\ntranslates: ${hash}\n---\n\n${text}\n`;
}

function note(code, source) {
    assertCode(code);
    if (!source || !fs.existsSync(source)) throw new Error('name a translated section or a folder of them: note <code> <file or dir>.');
    const files = fs.statSync(source).isDirectory()
        ? fs
              .readdirSync(source)
              .filter((name) => name.endsWith('.md'))
              .map((name) => path.join(source, name))
        : [source];
    const hashes = new Map(splitChangelog(fs.readFileSync(CHANGELOG_FILE, 'utf8')).map((section) => [section.version, sectionHash(section.body)]));
    const written = files.map((file) => {
        const version = path.basename(file, '.md');
        if (!hashes.has(version)) throw new Error(`${file}: CHANGELOG.md has no section ${version}.`);
        const match = /^summary: (.+)\n\n?([\s\S]*)$/.exec(fs.readFileSync(file, 'utf8'));
        if (!match) throw new Error(`${file}: expected "summary: ..." on its first line, then a blank line and the body.`);
        const target = path.join(NOTES_DIRECTORY, code, `${version}.md`);
        fs.mkdirSync(path.dirname(target), { recursive: true });
        fs.writeFileSync(target, renderNote({ version, summary: match[1], body: match[2], hash: hashes.get(version) }));
        return target;
    });
    try {
        execFileSync(path.join(REPOSITORY_ROOT, 'node_modules', '.bin', 'prettier'), ['--write', ...written], { stdio: 'ignore' });
    } catch {
        log(`Prettier did not run: run pnpm exec prettier --write ${relative(path.join(NOTES_DIRECTORY, code))} before committing.`);
    }
    log(`${written.length} notes written to ${relative(path.join(NOTES_DIRECTORY, code))}.`);
}

// A GLOSSARY.md table's English column: the terms a language decides, from the reference's own.
const termsIn = (markdown, heading) =>
    (markdown.split(/^## /m).find((section) => section.startsWith(`${heading}\n`)) ?? '')
        .split('\n')
        .filter((line) => line.startsWith('|') && !/^\|\s*-/.test(line))
        .slice(1)
        .map((line) => line.split('|')[1].trim());

// A new language's GLOSSARY.md: every term and release-note heading the reference decided, with no answer yet.
export function glossaryOf(referenceGlossary, code) {
    const name = nameOf(code);
    const table = (heading) =>
        [`| English | ${name} |`, '|---|---|', ...termsIn(referenceGlossary, heading).map((term) => `| ${term} | |`)].join('\n');
    return [
        `# ${name} glossary`,
        '',
        `How the site speaks ${name}. Every ${name} string follows it, and a new term is added here before a page uses it.`,
        '',
        '## Voice',
        '',
        'Each decision docs/playbooks/adding-a-site-language.md lists under "Voice", with an example.',
        '',
        '## Terms',
        '',
        `Every term ${nameOf(REFERENCE)} decided; answer each before the first page that uses it.`,
        '',
        table('Terms'),
        '',
        '## Release notes',
        '',
        table('Release notes'),
        '',
    ].join('\n');
}

// The English not-found page in a new language, for its translator to put in its words: its language, its link home, and
// its direction where its script runs from the right, as LANGUAGES' `dir` will be.
export function notFoundPageOf(english, code) {
    const direction = new Intl.Locale(code).getTextInfo().direction === 'rtl' ? ' dir="rtl"' : '';
    return english.replace('<html lang="en">', `<html lang="${code}"${direction}>`).replace('<a href="/">', `<a href="/${code}/">`);
}

function scaffold(code) {
    assertCode(code);
    const folder = path.join(I18N, code);
    if (fs.existsSync(path.join(folder, 'index.js'))) throw new Error(`${relative(folder)} has its index.js already.`);
    for (const module of indexModulesOf(REFERENCE)) {
        const source = fs.readFileSync(path.join(module.root, REFERENCE, module.name), 'utf8');
        const target = path.join(module.root, code, module.name);
        fs.mkdirSync(path.dirname(target), { recursive: true });
        fs.writeFileSync(
            target,
            source
                .replaceAll(`changelog-${REFERENCE}.js`, `changelog-${code}.js`)
                .replaceAll(`/i18n/${REFERENCE}/`, `/i18n/${code}/`)
                .replaceAll(nameOf(REFERENCE), nameOf(code)),
        );
    }
    fs.writeFileSync(path.join(folder, 'GLOSSARY.md'), glossaryOf(fs.readFileSync(path.join(I18N, REFERENCE, 'GLOSSARY.md'), 'utf8'), code));
    const notFound = path.join(LANDING, 'public', code, '404.html');
    fs.mkdirSync(path.dirname(notFound), { recursive: true });
    const english = fs.readFileSync(path.join(LANDING, 'public', '404.html'), 'utf8');
    fs.writeFileSync(notFound, notFoundPageOf(english, code));
    log(`Started ${code}: ${relative(folder)}'s index modules and GLOSSARY.md, and ${relative(notFound)} in English to translate.`);
    log(`Next: status ${code}.`);
}

async function status(code) {
    assertCode(code);
    const forms = await formsOf(code);
    const catalogs = await Promise.all(
        catalogsOf(REFERENCE).map(async (catalog) => {
            const { reference, own, lacking } = await lackingKeys(code, catalog, forms);
            const needed = new Set(neededKeysOf(Object.keys(reference), forms));
            return { catalog, lacking, unused: Object.keys(own).filter((key) => !needed.has(key)) };
        }),
    );
    const strings = catalogs.flatMap(({ lacking }) => textsOf(lacking));
    const complete = catalogs.filter(({ lacking, unused }) => !lacking.length && !unused.length).length;
    const sections = sectionsToTranslate(code);
    const { LANGUAGES } = await import(pathToFileURL(path.join(I18N, 'index.js')).href);
    const { PLAYGROUND_LANGUAGES } = await import(pathToFileURL(path.join(REPOSITORY_ROOT, 'tooling', 'cloud-contracts', 'account.js')).href);
    const loaders = fs.readFileSync(path.join(I18N, 'index.js'), 'utf8');
    const read = (file) => (fs.existsSync(file) ? fs.readFileSync(file, 'utf8') : null);
    const glossary = read(path.join(I18N, code, 'GLOSSARY.md'));
    const notFound = read(path.join(LANDING, 'public', code, '404.html'));
    const wiring = [
        ['its index modules (scaffold)', indexModulesOf(REFERENCE).every(({ root, name }) => fs.existsSync(path.join(root, code, name)))],
        ['GLOSSARY.md, every term answered', glossary !== null && !/\| \|$/m.test(glossary)],
        [`public/${code}/404.html in its words`, notFound !== null && !notFound.includes('<title>Not found')],
        [`public/${code}/og.png (node scripts/site/render-share-image.mjs ${code})`, fs.existsSync(path.join(LANDING, 'public', code, 'og.png'))],
        ['LANGUAGES in tooling/learn/src/i18n/languages.js', LANGUAGES.some((language) => language.code === code)],
        ['LOADERS in landing/src/i18n/index.js', new RegExp(`['"]?${code}['"]?: \\(\\) => import\\('\\./${code}/index\\.js'\\)`).test(loaders)],
        ['PLAYGROUND_LANGUAGES in tooling/cloud-contracts/account.js', PLAYGROUND_LANGUAGES.includes(code)],
    ];
    const lines = [
        `${code} (${nameOf(code)}) against ${REFERENCE}:`,
        `catalogs: ${complete} of ${catalogs.length} complete; ${strings.length} strings, ${wordsIn(strings)} words, to translate`,
        ...catalogs
            .filter(({ lacking }) => lacking.length)
            .map(({ catalog, lacking }) => `  ${catalog}: ${textsOf(lacking).length} strings, ${wordsIn(textsOf(lacking))} words`),
        ...catalogs
            .filter(({ unused }) => unused.length)
            .map(({ catalog, unused }) => `  ${catalog}: ${unused.length} no longer used, which write drops`),
        `release notes: ${sections.length} to translate${sections.some((section) => section.isStale) ? `, ${sections.filter((section) => section.isStale).length} of them translating an older English` : ''}`,
        'wiring:',
        ...wiring.map(([what, isDone]) => `  [${isDone ? 'x' : ' '}] ${what}`),
    ];
    process.stdout.write(`${lines.join('\n')}\n`);
}

const COMMANDS = { status, keys, write, notes, note, scaffold };

async function main([command, ...args]) {
    if (!Object.hasOwn(COMMANDS, command ?? '')) throw new Error(`usage: node scripts/site/i18n.mjs <${Object.keys(COMMANDS).join('|')}> <code> ...`);
    await COMMANDS[command](...args);
}

if (process.argv[1] && path.resolve(process.argv[1]) === fileURLToPath(import.meta.url)) {
    main(process.argv.slice(2)).catch((error) => {
        log(`i18n: ${error.message}`);
        process.exit(1);
    });
}
