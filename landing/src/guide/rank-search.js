import { PLATFORMS } from '../extensions/platforms.js';

// Shared by the browser and Pages. Keep the site pages and translations out of the function bundle.
export const MAX_RESULTS = 8;
const EXCERPT_LENGTH = 180;
const FIX_LENGTH = 198; // Leave room for both ellipses within 200 characters.

const fold = (text, lang) => text.toLocaleLowerCase(lang).replaceAll('’', "'").replace(/\s+/g, ' ');

// English technical questions and verbatim compiler errors also occur in translated guides.
const QUESTIONS = 'how what which where why';
const FILLERS = 'can could do does I i we to a the use using in with for on support supports are and';
const CJK_RUN = /[\p{Script=Han}\p{Script=Hiragana}\p{Script=Katakana}\p{Script=Hangul}ー]+/gu;

function prepareRules(rules, lang) {
    const words = (text) => fold(text, lang).split(' ').filter(Boolean);
    const questions = words(QUESTIONS + ' ' + (rules.questions ?? ''));
    const fillers = new Set([...questions, ...words(FILLERS + ' ' + (rules.fillers ?? ''))]);
    const libraries = ['library', 'libraries', ...(rules.libraries ?? [])].map((noun) => fold(noun, lang));
    const platforms = ['platform', 'platforms', ...(rules.platforms ?? [])];
    const parts = [...fillers, ...libraries, ...platforms].sort((a, b) => b.length - a.length);
    const errors = Object.entries(rules.errors ?? {}).flatMap(([name, aliases]) =>
        aliases.map((alias) => [fold(alias, lang), name]));
    return { questions, fillers, libraries, platforms, parts, errors };
}

// Keep the original text for excerpts and derive the search fields once, after loading the index.
export function prepareIndex({ entries, rules }, lang) {
    const index = entries.map((entry) => ({
        ...entry,
        lowerTitle: fold(entry.title, lang),
        lowerSub: fold(entry.sub, lang),
        lowerText: fold(entry.text, lang),
        tags: fold(entry.keywords?.join(' ') ?? '', lang),
    }));
    return { index, rules: prepareRules(rules, lang) };
}

// Split particles attached to API names, as in "OPFSを使うには". Keep unknown phrases intact.
function splitRun(run, parts) {
    const words = [];
    for (let i = 0; i < run.length;) {
        const part = parts.find((word) => run.startsWith(word, i));
        if (!part) return run;
        words.push(part);
        i += part.length;
    }
    return words.join(' ');
}

// Keep punctuation inside C++, Next.js, paths and versions. Only drop filler words in questions.
function termsOf(query, rules, lang) {
    let text = query.replace(/^[¿¡]+|[?？؟!.,:;。]+$/g, '').trim();
    if (lang === 'tr') text = text.replace(/'(?:y?[ıiuüae]|[dt][ae]n?|n?[ıiuü]n)(?= |$)/g, '');
    if (lang === 'fr' || lang === 'it') text = text.replace(/(^| )[ld]'/g, '$1');
    if (['ja', 'ko', 'zh-CN', 'zh-TW'].includes(lang)) {
        text = text.replace(CJK_RUN, (run) => ' ' + splitRun(run, rules.parts) + ' ');
    }
    const words = text.split(' ').filter(Boolean);
    const question = /[?？؟]$/.test(query) || /^can [iı] /.test(query) || words.some((word) => rules.questions.includes(word));
    const keywords = question ? words.filter((word) => !rules.fillers.has(word)) : words;
    return { question, terms: [...new Set(keywords.length ? keywords : words)] };
}

// The error's variable part (a symbol, path or library name) won't occur in the guide.
// For a missing executable, point to the missing-tool checks without guessing a fix.
function diagnostic(query, errors) {
    const translated = errors.find(([alias]) => query.includes(alias));
    if (translated) query = translated[1];
    if (/\bundefined symbol\b/.test(query)) return ['build', 'undefined symbol'];
    if (/cannot find -l/.test(query)) return ['build', 'cannot find -l'];
    if (/could not find \S+|command not found|spawn \S+ enoent/.test(query)) return ['diagnostics', 'missing tool'];
    if (/enoent.*no such file/.test(query)) return ['build', 'enoent'];
    if (/unbound types/.test(query)) return ['binding', 'unbound types'];
    if (/cannot register public name/.test(query)) return ['binding', 'cannot register public name'];
    const runtime = query.match(/sharedarraybuffer is not defined|opfs is only available inside a worker scope|(?:runtimeerror: )?out of memory|crossoriginisolated is false/);
    if (runtime) return ['runtime', runtime[0]];
    return null;
}

function namedLibrary(index, terms) {
    const ports = index.filter((entry) => entry.platforms && terms.some((term) =>
        term === entry.lowerTitle || entry.href.endsWith('/extensions/' + term + '/') ||
        (term.startsWith('@crossbind/') && entry.keywords?.includes(term))));
    if (ports.length !== 1) return null;
    const { title, href, sub } = ports[0];
    return { title, href, sub, snippet: sub };
}

// For a platform list, count published packages, not mentions of the platform in prose.
function libraryResults(index, terms, lang, rules) {
    const phrase = ' ' + terms.join(' ') + ' ';
    let query = phrase;
    for (const noun of rules.libraries) query = query.replaceAll(' ' + noun + ' ', ' ');
    if (query === phrase) return null;
    // React Native needs the library on both mobile targets.
    query = query.replaceAll(' react native ', ' ios android ');
    const topics = query.trim().split(' ').filter(Boolean);
    if (!topics.length) return null;
    const platforms = [...new Set(topics.map((word) => PLATFORMS.find(({ id, label }) => word === id || word === fold(label, lang))?.id))];
    if (platforms.includes(undefined)) return null;
    const ports = index.filter((entry) => entry.platforms && platforms.every((id) => entry.platforms.includes(id)));
    if (!ports.length) return [];
    const catalog = index.find((entry) => entry.href.endsWith('/extensions/#libraries'));
    const snippet = ports.map(({ title }) => title).join(', ');
    return [
        { title: catalog.title, href: catalog.href, sub: catalog.sub, snippet, platforms },
        ...ports.slice(0, MAX_RESULTS - 1).map(({ title, href, sub }) => ({ title, href, sub, snippet: sub })),
    ];
}

function scoreEntry(entry, terms, phrase) {
    let score = 0;
    for (const term of terms) {
        if (entry.lowerTitle.startsWith(term)) score += 100;
        else if (entry.lowerTitle.includes(term)) score += 60;
        else if (entry.lowerSub.includes(term)) score += 25;
        else if (entry.tags.includes(term)) score += 15;
        else {
            let at = entry.lowerText.indexOf(term);
            if (at < 0) return 0;
            // Cap repetition so a changelog mentioning a term often cannot outrank a title.
            for (let count = 0; count < 5 && at >= 0; count += 1) {
                score += 1;
                at = entry.lowerText.indexOf(term, at + term.length);
            }
        }
    }
    if (entry.lowerTitle === phrase) score += 120;
    if (terms.length > 1 && entry.lowerText.includes(phrase)) {
        score += entry.href.includes('/guide/troubleshooting/#') ? 200 : 20;
    }
    return score;
}

// Prefer the matching phrase, then the most specific word. Keep enough context after an error to show the remedy.
function excerpt(entry, phrase, terms, fix) {
    let at = entry.lowerText.indexOf(phrase);
    // A localized section may translate the whole heading, including "missing tool".
    if (fix && at < 0) at = 0;
    if (at < 0 && entry.lowerSub.includes(phrase)) return entry.sub;
    if (at < 0) {
        for (const term of terms) {
            at = entry.lowerText.indexOf(term);
            if (at >= 0) break;
        }
    }
    if (at < 0 && !entry.href.includes('#')) return entry.sub;
    const before = fix ? at : Math.max(0, at - 32);
    const boundary = entry.text.indexOf(' ', before);
    const start = before && boundary >= 0 && boundary < at ? boundary + 1 : before;
    const end = start + (fix ? FIX_LENGTH : EXCERPT_LENGTH);
    const after = entry.text.lastIndexOf(' ', end);
    const text = entry.text.slice(start, end < entry.text.length && after > end - 30 ? after : end);
    return (start ? '…' : '') + text.toWellFormed() + (end < entry.text.length ? '…' : '');
}

export function planSearch({ index, rules }, query, lang) {
    const input = fold(query.normalize(), lang).trim();
    const { terms, question } = termsOf(input, rules, lang);
    if (!terms.length) return { hits: [], semantic: false };
    const error = diagnostic(input, rules.errors);
    const libraries = !error && libraryResults(index, terms, lang, rules);
    if (libraries) return { hits: libraries, semantic: false };
    const phrase = terms.join(' ');
    const asksPlatforms = rules.platforms.some((noun) => (' ' + phrase + ' ').includes(' ' + noun + ' '));
    const library = !error && (question || asksPlatforms) && namedLibrary(index, terms);
    if (asksPlatforms && library) return { hits: [library], semantic: false };
    // Look for the most specific term first, so most entries can be ruled out with a single comparison.
    terms.sort((a, b) => b.length - a.length);
    const matches = [];
    for (const entry of index) {
        const fix = error && entry.href.endsWith('/guide/troubleshooting/#' + error[0]);
        const score = fix ? Infinity : scoreEntry(entry, terms, phrase);
        if (score) matches.push({ entry, score, fix });
    }
    const hits = matches.sort((a, b) => b.score - a.score).slice(0, MAX_RESULTS)
        .map(({ entry, fix }) => ({
            title: entry.title, href: entry.href, sub: entry.sub,
            snippet: excerpt(entry, fix ? error[1] : phrase, terms, fix) || entry.sub,
        }));
    // A question reduced to a known identifier, exact title or library needs no remote call.
    const first = matches[0]?.entry;
    const direct = first && (terms.length === 1 || first.lowerTitle === phrase || first.platforms ||
        first.href.includes('/extensions/') && first.href.endsWith('/#install'));
    // Show the named library immediately when the only match is release history
    // or no section matched. A semantic answer can still refine this choice.
    if (library && (!first || first.href.includes('/changelog/')) && !hits.some((hit) => hit.href === library.href)) {
        hits.unshift(library);
        if (hits.length > MAX_RESULTS) hits.pop();
    }
    // Keep pasted logs, links, email addresses and long opaque identifiers local.
    const pasted = /[\r\n]|https?:\/\/|\S+@\S+|[a-zA-Z0-9_-]{32}/.test(query);
    return { hits, semantic: question && !error && !direct && !pasted && input.length >= 4 };
}

export function rankSearch(index, query, lang) {
    return planSearch(index, query, lang).hits;
}
