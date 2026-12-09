import { posix } from 'node:path';
import { twinPath } from './twin.js';

const API_DOC = /\/blob\/main\/docs\/api\/([\w-]+\.md)$/;

// Same-site links in Markdown output point at the Markdown twin of the page when there is one,
// so an agent that follows them keeps reading Markdown instead of landing on the HTML build.
// A page under a language's prefix (`languages`: /tr/guide/x/) has its twin under it too, a
// language's home page included.
export function createLinkResolver({ site, repoUrl, pagePaths, languages = [] }) {
    const pages = new Set(pagePaths);
    const prefixOf = (path) => languages.map((code) => `/${code}`).find((prefix) => path === prefix || path.startsWith(`${prefix}/`)) ?? '';

    return (href) => {
        if (href.startsWith('#')) return href;
        if (href.startsWith(repoUrl)) {
            const doc = href.match(API_DOC);
            return doc ? `${site}/api/${doc[1]}` : href;
        }
        if (!href.startsWith('/')) return href;
        const [target, hash] = href.split('#');
        const path = target.replace(/\/+$/, '') || '/';
        const prefix = prefixOf(path);
        const page = path.slice(prefix.length) || '/';
        if (page !== '/' && !pages.has(page)) return `${site}${href}`;
        return `${site}${twinPath(path)}${hash ? `#${hash}` : ''}`;
    };
}

// A reference document's parent-relative links name repository files the site does not serve.
export function rewriteDocLinks(markdown, { repoUrl, docsDir }) {
    return markdown.replace(
        /\]\((\.\.\/[^)\s]+)\)/g,
        (_, relative) => `](${repoUrl}/blob/main/${posix.normalize(posix.join(docsDir, relative))})`,
    );
}
