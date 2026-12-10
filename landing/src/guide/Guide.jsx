import { Fragment } from 'react';
import PrevNext from '../components/PrevNext.jsx';
import { SideHeading, SideLink } from '../components/side.jsx';
import DocLayout from '../docs/DocLayout.jsx';
import { DOCS_BOOKS } from '../docs/books.js';
import Article from './Article.jsx';
import { inline } from '../../../tooling/learn/src/inline.jsx';
import { useI18n } from '../i18n/context.jsx';
import { msg, sectionLabel } from '../i18n/index.js';
import { REFERENCE } from '../reference/nav.js';
import { GUIDE } from './nav.js';

// A page of the guide or the reference in the doc shell (docs/DocLayout.jsx): its book's groups in the sidebar, under
// the switch between the docs' books.

// The books, by the id each of their pages carries (docs/book.js), with what the button that opens a book's sidebar on
// a phone and its prev/next say. A page of no book, as Agent setup, is read in the guide's.
const BOOKS = {
    guide: { ...GUIDE, menu: msg('Guide'), menuLabel: msg('Guide menu, {title}'), pages: msg('Guide pages') },
    reference: { ...REFERENCE, menu: msg('Reference'), menuLabel: msg('Reference menu, {title}'), pages: msg('Reference pages') },
};

// A link to a page outside /guide/ is active on that page and everything under it.
const isUnder = (path, href) => {
    const prefix = href.replace(/\/$/, '');
    return path === prefix || path.startsWith(`${prefix}/`);
};

function BookSide({ tokens, book, page }) {
    const { lang, t, href } = useI18n();
    return book.sections.map((section) => (
        <Fragment key={section.label}>
            <SideHeading tokens={tokens}>{sectionLabel(lang, section.label)}</SideHeading>
            {section.pages.map((item) => (
                <SideLink key={item.path} tokens={tokens} href={href(item.href)} label={t(item.label ?? item.title)} active={item.path === page.path} />
            ))}
            {section.links.map((link) => (
                <SideLink key={link.href} tokens={tokens} href={href(link.href)} label={t(link.title)} active={isUnder(page.path, link.href)} />
            ))}
        </Fragment>
    ));
}

export default function Guide({ tokens, page }) {
    const { t, href } = useI18n();
    const book = BOOKS[page.book] ?? BOOKS.guide;
    const headings = page.blocks.filter((block) => block.type === 'h2' && block.id);
    // The neighbours are the English pages; each reads in this page's language where it is translated.
    const near = (neighbour) => neighbour && { title: t(neighbour.title), href: href(neighbour.href) };
    const { prev, next } = book.neighbours(page);

    return (
        <DocLayout
            tokens={tokens}
            path={page.path}
            switcher={{ label: t('Docs'), items: DOCS_BOOKS, current: book.id }}
            menu={{ text: t(book.menu), label: t(book.menuLabel, { title: page.title }) }}
            side={<BookSide tokens={tokens} book={book} page={page} />}
            headings={headings}
        >
            <h1
                style={{
                    fontSize: 'clamp(30px, 4.5vw, 44px)',
                    fontWeight: 600,
                    letterSpacing: -1.5,
                    lineHeight: 1.1,
                    margin: '0 0 14px',
                    color: tokens.text,
                }}
            >
                {page.title}
            </h1>

            <p style={{ fontSize: 16.5, lineHeight: 1.65, color: tokens.textDim, margin: '0 0 34px' }}>{inline(page.lede, tokens)}</p>

            <Article tokens={tokens} blocks={page.blocks} />
            <PrevNext tokens={tokens} label={t(book.pages)} prev={near(prev)} next={near(next)} />
        </DocLayout>
    );
}
