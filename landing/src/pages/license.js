import LICENSE_TEXT from '../../generated/license.js';
import { LIBRARIES_URL } from '../data.js';
import { fill } from '../i18n/index.js';

// /license/: the repository's LICENSE, which prepare-site reads before every build, after a line on what it covers.
// Its first paragraph names the license; the rest are shown with their hard line breaks joined.
const [name, ...paragraphs] = LICENSE_TEXT.trim().split(/\n\s*\n/).map((paragraph) => paragraph.replace(/\s*\n\s*/g, ' '));

// The copyright line keeps the notice and the names as written, the notice every copy has to keep, and says "and
// crossbind contributors" in the page's language, as the footer does.
const COPYRIGHT = /^(Copyright \(c\) .+) and crossbind contributors$/;
const block = (text) => {
    const notice = text.match(COPYRIGHT)?.[1];
    return { type: 'p', text: notice ? fill('{notice} and crossbind contributors', { notice }) : text };
};

export default {
    kind: 'document',
    slug: 'license',
    title: 'License',
    description: fill('crossbind is free under the {name}; each prebuilt library package keeps the license of the library it wraps.', { name }, ['name']),
    lede: fill('crossbind is free under the {name} below. Each prebuilt library package keeps the license of the library it wraps, which its page under [Libraries]({libraries}) names.', { name, libraries: LIBRARIES_URL }, ['name']),
    section: 'License',
    path: '/license',
    href: '/license/',
    bindingInEnglish: true,
    blocks: paragraphs.map(block),
};
