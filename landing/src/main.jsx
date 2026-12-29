import { hydrate, render } from 'preact';
import { StrictMode } from 'react';
// Self-hosted: fonts.gstatic.com intermittently 404s the Geist woff2, which drops the page to a
// system font and shifts the layout.
import './fonts.css';
import App from './App.jsx';
import {
    BRAND, OG_IMAGE_ALT, ogImagePath, SITE, SITE_DESCRIPTION, SITE_TITLE,
} from './data.js';
import {
    directionOf, hreflangsOf, isIndexed, isTranslated, LANGUAGES, loadLanguage, loadLanguages, localizePage, localizePath,
    splitLanguage, translate,
} from './i18n/index.js';
import { findSitePage } from './site-pages.js';
import { structuredDataOf } from './structured-data.js';
import './styles.css';

const tree = (url) => (
    <StrictMode>
        <App url={url} />
    </StrictMode>
);

// This module is also imported by the prerender step, which runs in Node with no DOM.
if (typeof document !== 'undefined') {
    const root = document.getElementById('root');
    // The build bakes markup into index.html, so attach to it rather than replace it, once the page's language is
    // loaded: its catalog is a chunk of its own, which a translated page's head preloads.
    // The dev server has no prerendered output, hence the fallback.
    if (root.firstChild) {
        loadLanguage(splitLanguage(location.pathname).lang).then(() => hydrate(tree(), root));
    } else {
        // The dev server serves index.html for every route, so the page's own title and language are only written here,
        // with every language loaded, as the head names each one the page is in.
        loadLanguages().then(() => {
            const head = headFor(location.pathname);
            document.title = head.title;
            document.documentElement.lang = head.lang;
            if (head.dir) document.documentElement.dir = head.dir;
            render(tree(), root);
        });
    }
}

function titleFor(page, lang) {
    if (!page) return translate(lang, SITE_TITLE);
    if (page.kind === 'lab') return page.title;
    const title = page.headTitle ?? page.title;
    // A comparison's own title names crossbind already.
    return page.kind === 'compare' && title.includes(BRAND) ? title : `${title} · ${BRAND}`;
}

// Per-route <head>. These tags are deliberately absent from index.html: every page needs its own
// title, description, canonical and language, and a template copy would duplicate itself onto all sixteen.
// The constants that never vary (og:type, the share image's size, twitter:card, theme-color) stay in
// the template; the share image itself is the page's language's. index.html's <title> is the dev-server
// fallback and mirrors SITE_TITLE.
function headFor(url) {
    const { lang, path } = splitLanguage(url);
    const page = localizePage(lang, findSitePage(path));
    const href = page ? page.href : '/';
    const own = SITE + localizePath(lang, href);
    const title = titleFor(page, lang);
    const description = page ? page.description : translate(lang, SITE_DESCRIPTION);
    // Each language search engines list the page in, by its code and its catch-all, and x-default for a reader in none of them.
    const languages = LANGUAGES.filter(({ code }) => isTranslated(code, href) && isIndexed(code, href));
    const alternates = languages.length < 2 ? [] : [
        ...languages.flatMap(({ code }) => hreflangsOf(code).map((hreflang) => (
            { type: 'link', props: { rel: 'alternate', hreflang, href: SITE + localizePath(code, href) } }
        ))),
        { type: 'link', props: { rel: 'alternate', hreflang: 'x-default', href: SITE + href } },
    ];

    return {
        lang,
        dir: directionOf(lang),
        title,
        elements: new Set([
            { type: 'meta', props: { name: 'description', content: description } },
            ...(isIndexed(lang, href) ? [] : [{ type: 'meta', props: { name: 'robots', content: 'noindex' } }]),
            { type: 'link', props: { rel: 'canonical', href: own } },
            ...alternates,
            { type: 'meta', props: { property: 'og:title', content: title } },
            { type: 'meta', props: { property: 'og:description', content: description } },
            { type: 'meta', props: { property: 'og:url', content: own } },
            { type: 'meta', props: { property: 'og:image', content: SITE + ogImagePath(lang) } },
            { type: 'meta', props: { property: 'og:image:alt', content: translate(lang, OG_IMAGE_ALT) } },
            { type: 'meta', props: { name: 'twitter:title', content: title } },
            { type: 'meta', props: { name: 'twitter:description', content: description } },
            { type: 'meta', props: { name: 'twitter:image', content: SITE + ogImagePath(lang) } },
            ...structuredDataOf(own, page),
        ]),
    };
}

export async function prerender(data) {
    const { default: renderToString } = await import('preact-render-to-string');
    const url = data?.url || '/';
    // Every language, as the head names each one the page is in.
    await loadLanguages();

    return {
        html: renderToString(tree(url)),
        head: headFor(url),
    };
}
