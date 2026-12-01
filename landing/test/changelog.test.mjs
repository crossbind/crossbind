import { test } from 'node:test';
import assert from 'node:assert/strict';
import changelog from '../generated/changelog.js';
import { CHANGELOG_PAGE } from '../src/changelog/page.js';
import {
    catalogOf, DEFAULT_LANGUAGE, LANGUAGES, loadLanguages, localizePage,
} from '../src/i18n/index.js';

await loadLanguages();

// Every changelog section is translated into each of the site's other languages, from the English it has now:
// releases/crossbind/<code>/<version>.md (scripts/site/prepare-site.mjs reads them).
const OTHER_LANGUAGES = LANGUAGES.map(({ code }) => code).filter((code) => code !== DEFAULT_LANGUAGE);

// What a translation keeps of its English, block for block: each block's kind, its code as written, and the inline code
// and link targets of each text, in whatever order the language puts them.
const kept = (text) => [...[...text.matchAll(/`[^`]+`/g)].map(([part]) => part), ...[...text.matchAll(/\]\(([^)]+)\)/g)].map(([, target]) => target)].sort();
const shapeOf = (blocks) =>
    blocks.map(({ type, text, items, code, file }) => ({ type, code, file, text: text === undefined ? undefined : kept(text), items: items?.map(kept) }));

const isCurrent = (own, section) => own?.translates === section.hash;

for (const code of OTHER_LANGUAGES) {
    test(`every changelog section has its ${code} note, translated from the English it has now`, () => {
        const problems = changelog.sections.flatMap((section) => {
            const own = catalogOf(code).releaseNotes[section.version];
            const file = `releases/crossbind/${code}/${section.version}.md`;
            if (!own) return [`${file} is missing: translate the section and give it translates: ${section.hash}`];
            if (!isCurrent(own, section)) return [`${file} translates ${own.translates}, but the English is now ${section.hash}: translate what changed`];
            return [];
        });
        assert.deepEqual(problems, []);
    });

    test(`each ${code} note keeps its English's blocks, code, inline code and link targets`, () => {
        for (const section of changelog.sections) {
            const own = catalogOf(code).releaseNotes[section.version];
            if (own) assert.deepEqual(shapeOf(own.blocks), shapeOf(section.blocks), `releases/crossbind/${code}/${section.version}.md`);
        }
    });

    test(`the ${code} changelog shows each note word for word as its translation has it`, () => {
        const shown = localizePage(code, CHANGELOG_PAGE)
            .blocks.filter(({ type }) => type !== 'h2' && type !== 'release')
            .map(({ verbatim, ...block }) => block);
        const notes = changelog.sections.flatMap((section) => {
            const own = catalogOf(code).releaseNotes[section.version];
            return isCurrent(own, section) ? own.blocks : section.blocks;
        });
        assert.deepEqual(shown, notes);
    });
}

test('the English changelog shows the English notes', () => {
    const shown = CHANGELOG_PAGE.blocks.filter(({ type }) => type !== 'h2' && type !== 'release');
    assert.deepEqual(shown, changelog.sections.flatMap((section) => section.blocks));
});
