import { TUTORIAL_URL } from '../data.js';
import { guideHref } from '../guide/nav.js';
import { msg } from '../i18n/index.js';
import { REFERENCE_URL } from '../reference/nav.js';

// The docs' three books, each with what it is for: the header's Docs menu lists them, and the switch at the top of a
// docs page's left column moves between them (DocsSwitch.jsx). Each opens at its first page.
export const DOCS_BOOKS = [
    { id: 'guide', label: msg('Guide'), note: msg('How to do a task, step by step'), href: guideHref(), prefix: '/guide' },
    { id: 'reference', label: msg('Reference'), note: msg('Every command, option and API'), href: REFERENCE_URL, prefix: '/reference' },
    { id: 'tutorial', label: msg('Tutorial'), note: msg('Learn in the browser, lesson by lesson'), href: TUTORIAL_URL, prefix: '/tutorial' },
];
