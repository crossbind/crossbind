import { DOCS_BOOKS } from '../docs/books.js';
import { normalizePath } from '../guide/nav.js';
import { useI18n } from '../i18n/context.jsx';
import { isUnder, NavMenu } from './menu.jsx';

// The docs' three books (docs/books.js), each with a line of what it is for.

export default function DocsMenu({ tokens, path, active }) {
    const { t, href } = useI18n();
    const here = normalizePath(path);
    const items = DOCS_BOOKS.map((book) => ({ label: t(book.label), note: t(book.note), href: href(book.href), current: isUnder(here, book.prefix) }));

    return <NavMenu tokens={tokens} label={t('Docs')} active={active} items={items} />;
}
