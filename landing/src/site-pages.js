import { CHANGELOG_PAGE } from './changelog/page.js';
import COMPARE_PAGE, { COMPARE_PAGES } from './compare/index.js';
import { GUIDE_PAGES, normalizePath } from './guide/nav.js';
import AGENT_PAGE from './pages/agent.js';
import EXAMPLES_PAGE, { EXAMPLE_PAGES } from './pages/examples.js';
import EXTENSIONS_PAGE, { EXTENSION_PAGES } from './pages/extensions.js';
import LICENSE_PAGE from './pages/license.js';
import PACKAGES_PAGE, { PACKAGE_PAGES } from './pages/packages.js';
import PLAYGROUND_PAGE from './pages/playground.js';
import LAB_PAGE from './pages/lab.js';
import PRIVACY_PAGE from './pages/privacy.js';
import SUPPORT_PAGE from './pages/support.js';
import TERMS_PAGE from './pages/terms.js';
import { TUTORIAL_PAGES } from './pages/tutorial.js';
import { PORT_PAGES } from './ports/pages.js';
import { REFERENCE_PAGES } from './reference/nav.js';

// Every prerendered page of the site in one list: the guide, the reference, agent setup, the examples with each app's, the playground,
// the tutorial's steps, the extensions with each library's and each extension's page, the comparisons, the changelog, the packages
// and each package's releases, the support page, the privacy page, the terms and the license. Routing, prerendering, the sitemap, llms.txt and search all derive from it.
// Must stay importable from Node with no JSX: vite.config.js reads it.
export const SITE_PAGES = [
    GUIDE_PAGES, REFERENCE_PAGES, [AGENT_PAGE, EXAMPLES_PAGE, ...EXAMPLE_PAGES, PLAYGROUND_PAGE, LAB_PAGE], TUTORIAL_PAGES, [EXTENSIONS_PAGE, ...PORT_PAGES, ...EXTENSION_PAGES], [COMPARE_PAGE, ...COMPARE_PAGES], [CHANGELOG_PAGE, PACKAGES_PAGE, ...PACKAGE_PAGES, SUPPORT_PAGE, PRIVACY_PAGE, TERMS_PAGE, LICENSE_PAGE],
].flat();

export const SITE_ROUTES = SITE_PAGES.map((page) => page.href);

export function findSitePage(url) {
    const path = normalizePath(url);
    return SITE_PAGES.find((page) => page.path === path) || null;
}
