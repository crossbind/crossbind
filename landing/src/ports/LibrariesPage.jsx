import { Fragment } from 'react';
import { inline } from '../../../tooling/learn/src/inline.jsx';
import { useI18n } from '../i18n/context.jsx';

// /ports/ as its own page: one row per library, grouped by what it is for, with what a reader picks
// a library by: the page's `groups` (pages.js), in its language. Everything else is on the library's own page.

// An SPDX expression breaks only between its terms, never inside `GPL-2.0-or-later`.
const license = (expression) =>
    expression.split(' ').map((term, index) => (
        <Fragment key={index}>
            {index ? ' ' : ''}
            <span style={{ whiteSpace: 'nowrap' }}>{term}</span>
        </Fragment>
    ));

function LibraryRow({ tokens, library }) {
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

// The page around the rows, which /extensions/ has as well: its title, its lede and the paragraphs its blocks end with.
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

// A group of rows under its label, with the labels of the columns beside it where it has them.
export function RowGroup({ tokens, id, label, columns = null, children }) {
    return (
        <section aria-labelledby={id} style={{ marginTop: 44 }}>
            <div className="lib-group-head" style={{ fontSize: 13, fontWeight: 600, color: tokens.textMuted, marginBottom: 10 }}>
                <h2 id={id} style={{ fontSize: 'inherit', fontWeight: 'inherit', margin: 0, scrollMarginTop: 90 }}>
                    {label}
                </h2>
                {columns}
            </div>
            <ul style={{ listStyle: 'none', margin: 0, padding: 0, borderBottom: `1px solid ${tokens.border}` }}>
                {children}
            </ul>
        </section>
    );
}

// A row per entry, its name and one line of what it is beside it, opening its page, under the label of its group: the
// rows of /extensions/ and /integrations/. The line is the entry's `shown` where it has one, else its `summary`. A name
// that is no product's, "No bundler", reads in the page's language.
export function SummaryRows({ tokens, groups }) {
    const { t, href } = useI18n();
    return groups.map((group) => (
        <RowGroup key={group.id} tokens={tokens} id={group.id} label={group.label}>
            {group.items.map((item) => (
                <li key={item.id} style={{ borderTop: `1px solid ${tokens.border}` }}>
                    <a href={href(item.href)} className="lib-row summary-row" style={{ color: tokens.textDim, fontSize: 14, lineHeight: 1.5 }}>
                        <span className="lib-name" style={{ color: tokens.text, fontWeight: 600, fontSize: 15 }}>{t(item.name)}</span>
                        <span className="lib-summary">{inline(item.shown ?? item.summary, tokens)}</span>
                    </a>
                </li>
            ))}
        </RowGroup>
    ));
}

export default function LibrariesPage({ tokens, page }) {
    const { t } = useI18n();
    return (
        <RowsPage tokens={tokens} page={page}>
            {page.groups.map((group, index) => (
                <RowGroup
                    key={group.id}
                    tokens={tokens}
                    id={group.id}
                    label={group.label}
                    columns={index === 0 ? (
                        <>
                            <span className="lib-version lib-label" aria-hidden="true">{t('Version')}</span>
                            <span className="lib-license lib-label" aria-hidden="true">{t('License')}</span>
                        </>
                    ) : null}
                >
                    {group.libraries.map((library) => (
                        <LibraryRow key={library.href} tokens={tokens} library={library} />
                    ))}
                </RowGroup>
            ))}
        </RowsPage>
    );
}
