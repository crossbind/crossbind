import fs from 'node:fs';
import path from 'node:path';

const ROOT = '<div id="root"></div>';
const TITLE = /<title>[^<]*<\/title>/;
const LANGUAGE = /<html lang="[^"]*">/;

const escapeHtml = (text) => String(text).replace(/&/g, '&amp;').replace(/"/g, '&quot;').replace(/</g, '&lt;').replace(/>/g, '&gt;');

const preloadOf = (file) => (file ? [{ type: 'link', props: { rel: 'modulepreload', crossorigin: true, href: file } }] : []);

// A script's `json` is its content, with each < escaped, as a </script> in a text would end the script.
const tagOf = ({ type, props, json }) =>
    `<${type}${Object.entries(props)
        .filter(([, value]) => value != null)
        .map(([name, value]) => (value === true ? ` ${name}` : ` ${name}="${escapeHtml(value)}"`))
        .join('')}>${json == null ? '' : `${JSON.stringify(json).replace(/</g, '\\u003c')}</${type}>`}`;

// `preloads` names each language's chunk, its catalog, by language: a page in one preloads it beside the entry.
export function renderPage(template, { html, head }, preloads = {}) {
    if (!TITLE.test(template) || !template.includes('</head>') || !template.includes(ROOT)) {
        throw new Error(`The page template has no <title>, </head> or empty ${ROOT} for a prerendered page to fill.`);
    }
    if (head.lang && !LANGUAGE.test(template)) {
        throw new Error('The page template has no <html lang="…"> for a prerendered page to give its language.');
    }
    // Replaced through functions: a page's markup can hold `$&` or `$1`. A page in another language (/tr/…) gives its own,
    // and a right-to-left one its direction.
    const direction = head.dir ? ` dir="${escapeHtml(head.dir)}"` : '';
    return template
        .replace(LANGUAGE, (tag) => (head.lang ? `<html lang="${escapeHtml(head.lang)}"${direction}>` : tag))
        .replace(TITLE, () => `<title>${escapeHtml(head.title)}</title>`)
        .replace('</head>', () => `${[...head.elements, ...preloadOf(preloads[head.lang])].map(tagOf).join('\n')}</head>`)
        .replace(ROOT, () => `<div id="root">${html}</div>`);
}

async function renderOf(prerender, url) {
    try {
        return await prerender({ url });
    } catch (error) {
        throw new Error(`Prerendering ${url} failed: ${error.message}`, { cause: error });
    }
}

export async function prerenderPages({ outDir, routes, prerender, preloads = {} }) {
    const template = fs.readFileSync(path.join(outDir, 'index.html'), 'utf8');
    for (const route of ['/', ...routes]) {
        // The URL the site's pages have always been rendered with: no trailing slash (normalizePath takes both).
        const url = route.replace(/\/$/, '') || '/';
        const file = path.join(outDir, url, 'index.html');
        fs.mkdirSync(path.dirname(file), { recursive: true });
        fs.writeFileSync(file, renderPage(template, await renderOf(prerender, url), preloads));
    }
}
