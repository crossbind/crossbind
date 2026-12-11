import { inline } from '../../../tooling/learn/src/inline.jsx';

// The page around /packages/'s rows (pages/PackagesPage.jsx) and their groups.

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
