import { twinPath } from './twin.js';

// Same-site links in Markdown output point at the Markdown twin of the page when there is one,
// so an agent that follows them keeps reading Markdown instead of landing on the HTML build.
// A page under a language's prefix (`languages`: /tr/guide/x/) has its twin under it too, a
// language's home page included.
export function createLinkResolver({ site, pagePaths, languages = [] }) {
    const pages = new Set(pagePaths);
    const prefixOf = (path) => languages.map((code) => `/${code}`).find((prefix) => path === prefix || path.startsWith(`${prefix}/`)) ?? '';

    return (href) => {
        if (href.startsWith('#')) return href;
        if (!href.startsWith('/')) return href;
        const [target, hash] = href.split('#');
        const path = target.replace(/\/+$/, '') || '/';
        const prefix = prefixOf(path);
        const page = path.slice(prefix.length) || '/';
        if (page !== '/' && !pages.has(page)) return `${site}${href}`;
        return `${site}${twinPath(path)}${hash ? `#${hash}` : ''}`;
    };
}
