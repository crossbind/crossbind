import changelog from '../../generated/changelog.js';
import { normalizePath } from '../guide/nav.js';
import { catalogOf, msg } from '../i18n/index.js';
import { RELEASE } from '../release.js';
import { CHANGELOG_INDEX_HREF, CHANGELOG_INDEX_PATH } from './route.js';

// The changelog is CHANGELOG.md rendered as one page of its own, newest release first
// (scripts/site/prepare-site.mjs converts it and checks it against the notes). A version that is in
// the verified snapshot gets its release row - channel, date, npm and GitHub links - under its
// heading; the rest are entries from before the release manifest, shown as written. In another language
// each section is its translated note, from releases/crossbind/<code>/, which comes with the language's catalog.
//
// This module must stay importable from Node with no JSX: vite.config.js reads it for the sitemap.

const verified = new Map(RELEASE.history.map((entry) => [entry.version, entry]));

const sectionBlocks = (section, notes) => [
    { type: 'h2', id: section.version, text: `v${section.version}` },
    ...(verified.has(section.version) ? [{ type: 'release', release: verified.get(section.version) }] : []),
    ...notes,
];

// A section's note in `code` where its translation is of the English the section has now, else the English, which
// test/changelog.test.mjs refuses; either is kept as written. A language's notes come with its catalog.
function notesIn(code, section) {
    const own = catalogOf(code).releaseNotes[section.version];
    const notes = own?.translates === section.hash ? own.blocks : section.blocks;
    return notes.map((block) => ({ ...block, verbatim: true }));
}

export const CHANGELOG_PAGE = {
    kind: 'changelog',
    slug: '',
    title: msg('Changelog'),
    description: msg('Every crossbind release on one page, newest first. Released versions carry their verified npm and GitHub links.'),
    section: 'Changelog',
    path: CHANGELOG_INDEX_PATH,
    href: CHANGELOG_INDEX_HREF,
    blocks: changelog.sections.flatMap((section) => sectionBlocks(section, section.blocks)),
    blocksIn: (code) => changelog.sections.flatMap((section) => sectionBlocks(section, notesIn(code, section))),
};

export const CHANGELOG_ROUTES = [CHANGELOG_PAGE.href];

export function findChangelogPage(url) {
    return normalizePath(url) === CHANGELOG_PAGE.path ? CHANGELOG_PAGE : null;
}
