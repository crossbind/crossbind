import { Fragment } from 'react';
import { SideHeading, SideLink } from '../components/side.jsx';
import { GUIDE } from '../guide/nav.js';
import { useI18n } from '../i18n/context.jsx';
import { sectionLabel } from '../i18n/index.js';
import { TUTORIAL_SECTIONS } from '../pages/tutorial.js';
import { REFERENCE } from '../reference/nav.js';
import Contents from '../tutorial/Contents.jsx';

// Each docs book's list in the left column (books.js): the guide's and the reference's groups, the tutorial's numbered
// steps. A page shows its own book's, or the one a reader picks in the switch to look at without leaving the page.

const GROUPED = { guide: GUIDE, reference: REFERENCE };

// A link to a page outside /guide/ is active on that page and everything under it.
const isUnder = (path, href) => {
    const prefix = href.replace(/\/$/, '');
    return path === prefix || path.startsWith(`${prefix}/`);
};

function Groups({ tokens, book, path }) {
    const { lang, t, href } = useI18n();
    return book.sections.map((section) => (
        <Fragment key={section.label}>
            <SideHeading tokens={tokens}>{sectionLabel(lang, section.label)}</SideHeading>
            {section.pages.map((item) => (
                <SideLink key={item.path} tokens={tokens} href={href(item.href)} label={t(item.label ?? item.title)} active={item.path === path} />
            ))}
            {section.links.map((link) => (
                <SideLink key={link.href} tokens={tokens} href={href(link.href)} label={t(link.title)} active={isUnder(path, link.href)} />
            ))}
        </Fragment>
    ));
}

export default function BookList({ tokens, id, path }) {
    const { t } = useI18n();
    if (GROUPED[id]) return <Groups tokens={tokens} book={GROUPED[id]} path={path} />;
    // As far under the switch as a group's heading, whose top margin is 18px.
    return (
        <nav aria-label={t('Tutorial contents')} style={{ display: 'flex', flexDirection: 'column', marginBlockStart: 18 }}>
            <Contents tokens={tokens} sections={TUTORIAL_SECTIONS} path={path} />
        </nav>
    );
}
