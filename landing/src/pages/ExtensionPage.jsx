import Article from '../guide/Article.jsx';
import { DetailPage, Fact } from '../ports/PortPage.jsx';
import { EXTENSIONS_URL } from '../data.js';
import { useI18n } from '../i18n/context.jsx';

// /extensions/<name>/ (pages/extensions.js): one extension's README, as its library's page is a library's, with its
// package and its links above it.
export default function ExtensionPage({ tokens, page }) {
    const { t, href } = useI18n();
    return (
        <DetailPage
            tokens={tokens}
            page={page}
            back={{ href: href(EXTENSIONS_URL), label: t('All extensions') }}
            facts={<Fact tokens={tokens} label={t('Package')} value={page.extension.package} />}
        >
            {/* A README opens with a paragraph, where a library's page opens with a heading, which keeps its own room. */}
            <div style={{ marginTop: 26 }}>
                <Article tokens={tokens} blocks={page.blocks} />
            </div>
        </DetailPage>
    );
}
