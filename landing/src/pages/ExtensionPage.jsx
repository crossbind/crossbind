import PackagePage from '../extensions/PackagePage.jsx';
import Article from '../guide/Article.jsx';

// /extensions/<name>/ (pages/extensions.js): one extension's README in a package page (extensions/PackagePage.jsx), as
// its library's page is a library's.
export default function ExtensionPage({ tokens, page }) {
    return (
        <PackagePage tokens={tokens} page={page}>
            <Article tokens={tokens} blocks={page.blocks} />
        </PackagePage>
    );
}
