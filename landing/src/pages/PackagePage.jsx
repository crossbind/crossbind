import { PACKAGES_URL } from '../data.js';
import Article from '../guide/Article.jsx';
import { useI18n } from '../i18n/context.jsx';
import { DetailPage, Fact } from '../ports/PortPage.jsx';

// /packages/<name>/ (pages/packages.js): a package's releases, or a library's packages', newest first.
export default function PackagePage({ tokens, page }) {
    const { t, href } = useI18n();
    return (
        <DetailPage
            tokens={tokens}
            page={page}
            back={{ href: href(PACKAGES_URL), label: t('All packages') }}
            facts={<Fact tokens={tokens} label={t('Version')} value={page.version} />}
        >
            <Article tokens={tokens} blocks={page.blocks} />
        </DetailPage>
    );
}
