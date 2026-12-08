import { Fragment } from 'react';
import { inline } from '../../../tooling/learn/src/inline.jsx';
import { useI18n } from '../i18n/context.jsx';
import { msg } from '../i18n/index.js';

// The rows of /extensions/ and /packages/ and the page around them: a library's row with what a reader picks a library
// by, an extension's with one line of what it is. Everything else is on the row's own page.

// An SPDX expression breaks only between its terms, never inside `GPL-2.0-or-later`.
const license = (expression) =>
    expression.split(' ').map((term, index) => (
        <Fragment key={index}>
            {index ? ' ' : ''}
            <span style={{ whiteSpace: 'nowrap' }}>{term}</span>
        </Fragment>
    ));

export function LibraryRow({ tokens, library }) {
    const { href } = useI18n();
    return (
        <li style={{ borderTop: `1px solid ${tokens.border}` }}>
            <a href={href(library.href)} className="lib-row" style={{ color: tokens.textDim, fontSize: 14, lineHeight: 1.5 }}>
                <span className="lib-name" style={{ color: tokens.text, fontWeight: 600, fontSize: 15 }}>{library.name}</span>
                <span className="lib-summary">{library.summary}</span>
                <span className="lib-version" style={{ fontFamily: tokens.mono, fontSize: 12.5 }}><span className="ltr">{library.version}</span></span>
                <span className="lib-license" style={{ fontFamily: tokens.mono, fontSize: 12.5 }}><span className="ltr">{license(library.license)}</span></span>
            </a>
        </li>
    );
}

// The page around the rows: its title, its lede and the paragraphs its blocks end with.
export function RowsPage({ tokens, page, children }) {
    return (
        <main id="content">
            <section style={{ padding: '52px var(--content-x) 80px' }}>
                <div style={{ maxWidth: 1040 }}>
                    <h1
                        style={{
                            fontSize: 'clamp(36px, 5vw, 54px)',
                            fontWeight: 600,
                            letterSpacing: -2,
                            lineHeight: 1.02,
                            margin: '0 0 16px',
                            color: tokens.text,
                        }}
                    >
                        {page.title}
                    </h1>
                    <p style={{ fontSize: 17, lineHeight: 1.65, color: tokens.textDim, margin: 0, maxWidth: 720 }}>{inline(page.lede, tokens)}</p>

                    {children}

                    {page.blocks.map((block) =>
                        block.type === 'p' ? (
                            <p key={block.text} style={{ fontSize: 14, lineHeight: 1.65, color: tokens.textDim, margin: '36px 0 0', maxWidth: 720 }}>
                                {inline(block.text, tokens)}
                            </p>
                        ) : null,
                    )}
                </div>
            </section>
        </main>
    );
}

// A group of rows under its label, a heading of the level given, with the labels of the columns beside it where it has
// them.
export function RowGroup({ tokens, id, label, level = 2, columns = null, children }) {
    const Heading = `h${level}`;
    return (
        <section aria-labelledby={id} style={{ marginTop: 44 }}>
            <div className="lib-group-head" style={{ fontSize: 13, fontWeight: 600, color: tokens.textMuted, marginBottom: 10 }}>
                <Heading id={id} style={{ fontSize: 'inherit', fontWeight: 'inherit', margin: 0, scrollMarginTop: 90 }}>
                    {label}
                </Heading>
                {columns}
            </div>
            <ul style={{ listStyle: 'none', margin: 0, padding: 0, borderBottom: `1px solid ${tokens.border}` }}>
                {children}
            </ul>
        </section>
    );
}

// An extension's row: its name and one line of what it is beside it, opening its page. The line is the row's `shown`
// where it has one, else its `summary`.
export function SummaryRow({ tokens, item }) {
    const { t, href } = useI18n();
    return (
        <li style={{ borderTop: `1px solid ${tokens.border}` }}>
            <a href={href(item.href)} className="lib-row summary-row" style={{ color: tokens.textDim, fontSize: 14, lineHeight: 1.5 }}>
                <span className="lib-name" style={{ color: tokens.text, fontWeight: 600, fontSize: 15 }}>{t(item.name)}</span>
                <span className="lib-summary">{inline(item.shown ?? item.summary, tokens)}</span>
            </a>
        </li>
    );
}

// What each mark of a community row says, on hover and to a screen reader.
const MARKS = {
    community: { label: msg('Community'), note: msg('Published by someone other than crossbind, which does not review it') },
    provenance: { label: msg('Provenance'), note: msg('npm holds a provenance attestation: a CI workflow built it from its public repository') },
    outdated: { label: msg('Outdated'), note: msg('Its crossbind range, {range}, takes neither this version of crossbind nor the stable release it leads to') },
};

// A community package's row: its name opening its npm page, the line its author wrote, as written and no Markdown, its
// marks, and its repository where it names one. The name's link covers the row; the repository's sits above it.
export function CommunityRow({ tokens, item }) {
    const { t } = useI18n();
    const external = { target: '_blank', rel: 'noopener noreferrer nofollow ugc' };
    return (
        <li style={{ borderTop: `1px solid ${tokens.border}` }}>
            <div className="lib-row summary-row community-row" style={{ color: tokens.textDim, fontSize: 14, lineHeight: 1.5 }}>
                <a href={item.href} className="lib-name package-link ltr" style={{ color: tokens.text, fontWeight: 600, fontSize: 15, overflowWrap: 'anywhere' }} {...external}>
                    {item.name}
                </a>
                <span className="lib-summary">
                    <span dir="auto">{item.summary}</span>
                    <span className="community-links">
                        {item.marks.map((mark) => {
                            const note = t(MARKS[mark].note, { range: item.range });
                            return (
                                <span key={mark} className="community-mark" title={note} aria-label={`${t(MARKS[mark].label)}: ${note}`} style={{ border: `1px solid ${tokens.border}`, color: tokens.textMuted }}>
                                    {t(MARKS[mark].label)}
                                </span>
                            );
                        })}
                        {item.links.map((link) => (
                            <a key={link.href} href={link.href} style={{ color: tokens.accentText }} {...external}>
                                {t('Source')}
                            </a>
                        ))}
                    </span>
                </span>
            </div>
        </li>
    );
}

