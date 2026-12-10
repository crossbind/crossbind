import ExtensionLayout from '../extensions/ExtensionLayout.jsx';
import { CATEGORIES } from '../extensions/categories.js';
import Article from '../guide/Article.jsx';
import { useI18n } from '../i18n/context.jsx';
import { DetailHead, Fact } from '../ports/PortPage.jsx';

// /extensions/<name>/ (pages/extensions.js): one extension's README, as its library's page is a library's, with its
// package and its links above it, in the group its package's category names.
export default function ExtensionPage({ tokens, page }) {
    const { t } = useI18n();
    const group = CATEGORIES.find(({ id }) => id === page.extension.category).group;
    return (
        <ExtensionLayout tokens={tokens} page={page} group={group}>
            <DetailHead tokens={tokens} page={page} facts={<Fact tokens={tokens} label={t('Package')} value={page.extension.package} />} />
            {/* A README opens with a paragraph, where a library's page opens with a heading, which keeps its own room. */}
            <div style={{ marginTop: 26 }}>
                <Article tokens={tokens} blocks={page.blocks} />
            </div>
        </ExtensionLayout>
    );
}
