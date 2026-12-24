import { useCallback, useState } from 'react';
import HomeNav from './components/HomeNav.jsx';
import Nav from './components/Nav.jsx';
import ChangelogPage from './changelog/ChangelogPage.jsx';
import ComparePage from './compare/ComparePage.jsx';
import Guide from './guide/Guide.jsx';
import DocumentPage from './pages/DocumentPage.jsx';
import ExtensionPage from './pages/ExtensionPage.jsx';
import ExtensionsPage from './pages/ExtensionsPage.jsx';
import PackagePage from './pages/PackagePage.jsx';
import PackagesPage from './pages/PackagesPage.jsx';
import ExamplePage from './pages/ExamplePage.jsx';
import ExamplesPage from './pages/ExamplesPage.jsx';
import LabPage from './pages/LabPage.jsx';
import PlaygroundPage from './playground/PlaygroundPage.jsx';
import PortPage from './ports/PortPage.jsx';
import Search from './guide/Search.jsx';
import Apps from './sections/Apps.jsx';
import Closing from './sections/Closing.jsx';
import ExtensionMap from './sections/ExtensionMap.jsx';
import Hero from './sections/Hero.jsx';
import Libraries from './sections/Libraries.jsx';
import Licenses from './sections/Licenses.jsx';
import Project from './sections/Project.jsx';
import Showcase from './sections/Showcase.jsx';
import Stores from './sections/Stores.jsx';
import { LanguageProvider } from './i18n/context.jsx';
import {
    isTranslated, localizePage, splitLanguage, translate,
} from './i18n/index.js';
import { findSitePage } from './site-pages.js';
import { resolveTokens } from './theme.js';
import TutorialPage from './tutorial/TutorialPage.jsx';
import { useTheme } from './useTheme.js';

// Routing is one lookup. Every guide URL is prerendered to its own HTML file, so links stay
// plain <a href> and the browser does the navigation - no router, no history handling, and a
// crawler (or a JS-less visitor) sees the finished page.
//
// `url` is passed by the prerenderer, which has no DOM; the browser falls back to its location.
function currentPath(url) {
    if (url) return url;
    return typeof location === 'undefined' ? '/' : location.pathname;
}

// Libraries, Integrations, Examples, the playground, the tutorial, the comparisons, Privacy and License are pages of
// their own; everything else that is not the landing renders in the guide shell.
function Page({ tokens, page }) {
    if (page.kind === 'port') return <PortPage tokens={tokens} page={page} />;
    if (page.kind === 'extensions') return <ExtensionsPage tokens={tokens} page={page} />;
    if (page.kind === 'extension') return <ExtensionPage tokens={tokens} page={page} />;
    if (page.kind === 'examples') return <ExamplesPage tokens={tokens} page={page} />;
    if (page.kind === 'example') return <ExamplePage tokens={tokens} page={page} />;
    if (page.kind === 'playground') return <PlaygroundPage tokens={tokens} page={page} />;
    if (page.kind === 'lab') return <LabPage tokens={tokens} page={page} />;
    if (page.kind === 'tutorial') return <TutorialPage tokens={tokens} page={page} />;
    if (page.kind === 'changelog') return <ChangelogPage tokens={tokens} page={page} />;
    if (page.kind === 'packages') return <PackagesPage tokens={tokens} page={page} />;
    if (page.kind === 'package') return <PackagePage tokens={tokens} page={page} />;
    if (page.kind === 'compare') return <ComparePage tokens={tokens} page={page} />;
    if (page.kind === 'document') return <DocumentPage tokens={tokens} page={page} />;
    return <Guide tokens={tokens} page={page} />;
}

export default function App({ url }) {
    const [theme, toggleTheme] = useTheme();
    const [searchOpen, setSearchOpen] = useState(false);
    const { lang, path } = splitLanguage(currentPath(url));
    const tokens = resolveTokens(theme, lang);
    const page = isTranslated(lang, path) ? localizePage(lang, findSitePage(path)) : null;

    const openSearch = useCallback(() => setSearchOpen(true), []);
    const closeSearch = useCallback(() => setSearchOpen(false), []);

    return (
        <LanguageProvider lang={lang}>
            <div
                style={{
                    background: tokens.bg,
                    color: tokens.text,
                    fontFamily: tokens.sans,
                    minHeight: '100vh',
                    // The shade a hovered menu link takes (styles.css), set on the page so menus outside the navbar get it too.
                    '--nav-shade': tokens.shade,
                }}
            >
                <a href="#content" className="skip-link tap-target">
                    {translate(lang, 'Skip to content')}
                </a>
                <Nav tokens={tokens} path={path} onToggleTheme={toggleTheme} onOpenSearch={openSearch} />
                {!page && <HomeNav tokens={tokens} />}
                {page ? (
                    <Page tokens={tokens} page={page} />
                ) : (
                    <main id="content" className="home-bands" style={{ '--band': tokens.band, '--code-bg-on-band': tokens.codeBgOnBand }}>
                        <Hero tokens={tokens} />
                        <ExtensionMap tokens={tokens} />
                        <Project tokens={tokens} />
                        <Libraries tokens={tokens} />
                        <Showcase tokens={tokens} />
                        <Apps tokens={tokens} />
                        <Stores tokens={tokens} />
                        <Licenses tokens={tokens} />
                    </main>
                )}
                {/* The playground is one screen; its console links Privacy. */}
                {page?.kind === 'playground' ? null : <Closing tokens={tokens} />}
                <Search tokens={tokens} open={searchOpen} onOpen={openSearch} onClose={closeSearch} />
            </div>
        </LanguageProvider>
    );
}
