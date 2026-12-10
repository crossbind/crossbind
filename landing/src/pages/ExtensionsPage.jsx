import { inline } from '../../../tooling/learn/src/inline.jsx';
import SideSwitch from '../components/SideSwitch.jsx';
import { EXTENSION_GROUP_LINKS } from '../extensions/menu.js';
import { useI18n } from '../i18n/context.jsx';
import { CommunityRow, LibraryRow, RowGroup, RowsPage, SummaryRow } from '../ports/LibrariesPage.jsx';

// /extensions/ (pages/extensions.js): under each of its four groups, a heading per category with its rows, a library's
// with its version and license, an extension's with one line of what it is, and after ours the community's, as their
// authors wrote them; Other last, with no heading of its own for its rows. Our rows are the page's, in its language.
// The four groups make a row under the title, each opening its heading.
function Row({ tokens, item }) {
    if (item.kind === 'library') return <LibraryRow tokens={tokens} library={item} />;
    if (item.kind === 'community') return <CommunityRow tokens={tokens} item={item} />;
    return <SummaryRow tokens={tokens} item={item} />;
}

export default function ExtensionsPage({ tokens, page }) {
    const { t } = useI18n();
    return (
        <RowsPage tokens={tokens} page={page}>
            <div style={{ marginTop: 28, marginInlineStart: -10 }}>
                <SideSwitch tokens={tokens} label={t('Extensions')} items={EXTENSION_GROUP_LINKS} placement="bar" />
            </div>
            {page.groups.map((group) => (
                <section key={group.id} aria-labelledby={group.id} style={{ marginTop: 64 }}>
                    <h2 id={group.id} style={{ fontSize: 24, fontWeight: 600, letterSpacing: -0.5, margin: 0, color: tokens.text, scrollMarginTop: 90 }}>
                        {group.label}
                    </h2>
                    {group.intro ? (
                        <p style={{ fontSize: 15, lineHeight: 1.65, color: tokens.textDim, margin: '10px 0 0', maxWidth: 720 }}>{inline(group.intro, tokens)}</p>
                    ) : null}
                    {group.categories.map((category, index) => (
                        <RowGroup
                            key={category.id}
                            tokens={tokens}
                            id={category.id}
                            label={category.label}
                            level={3}
                            columns={group.id === 'libraries' && index === 0 ? (
                                <>
                                    <span className="lib-version lib-label" aria-hidden="true">{t('Version')}</span>
                                    <span className="lib-license lib-label" aria-hidden="true">{t('License')}</span>
                                </>
                            ) : null}
                        >
                            {category.rows.map((item) => (
                                <Row key={item.href} tokens={tokens} item={item} />
                            ))}
                        </RowGroup>
                    ))}
                    {group.rows.length ? (
                        <ul style={{ listStyle: 'none', margin: '20px 0 0', padding: 0, borderBottom: `1px solid ${tokens.border}` }}>
                            {group.rows.map((item) => (
                                <Row key={item.href} tokens={tokens} item={item} />
                            ))}
                        </ul>
                    ) : null}
                </section>
            ))}
        </RowsPage>
    );
}
