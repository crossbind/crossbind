import { RowsPage, SummaryRows } from '../ports/LibrariesPage.jsx';

// /integrations/ (pages/integrations.js), as /extensions/ is laid out: one row per tool, grouped by its kind, with its name
// and what it is, each opening the section of the guide that sets it up. The rows are the page's, in its language.
export default function IntegrationsPage({ tokens, page }) {
    return (
        <RowsPage tokens={tokens} page={page}>
            <SummaryRows tokens={tokens} groups={page.groups} />
        </RowsPage>
    );
}
