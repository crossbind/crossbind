import { RowsPage, SummaryRows } from '../ports/LibrariesPage.jsx';

// /extensions/ (pages/extensions.js), as /ports/ is laid out: one row per extension, grouped by what it does, with its name
// and what it is. How to use or write one is the guide's. The rows are the page's, in its language.
export default function ExtensionsPage({ tokens, page }) {
    return (
        <RowsPage tokens={tokens} page={page}>
            <SummaryRows tokens={tokens} groups={page.groups} />
        </RowsPage>
    );
}
