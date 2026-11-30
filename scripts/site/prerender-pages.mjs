import fs from 'node:fs';
import path from 'node:path';

const ROOT = '<div id="root"></div>';
const TITLE = /<title>[^<]*<\/title>/;

const escapeHtml = (text) => String(text).replace(/&/g, '&amp;').replace(/"/g, '&quot;').replace(/</g, '&lt;').replace(/>/g, '&gt;');

const tagOf = ({ type, props }) =>
    `<${type}${Object.entries(props)
        .filter(([, value]) => value != null)
        .map(([name, value]) => ` ${name}="${escapeHtml(value)}"`)
        .join('')}>`;

export function renderPage(template, { html, head }) {
    if (!TITLE.test(template) || !template.includes('</head>') || !template.includes(ROOT)) {
        throw new Error(`The page template has no <title>, </head> or empty ${ROOT} for a prerendered page to fill.`);
    }
    // Replaced through functions: a page's markup can hold `$&` or `$1`.
    return template
        .replace(TITLE, () => `<title>${escapeHtml(head.title)}</title>`)
        .replace('</head>', () => `${[...head.elements].map(tagOf).join('\n')}</head>`)
        .replace(ROOT, () => `<div id="root">${html}</div>`);
}

async function renderOf(prerender, url) {
    try {
        return await prerender({ url });
    } catch (error) {
        throw new Error(`Prerendering ${url} failed: ${error.message}`, { cause: error });
    }
}

export async function prerenderPages({ outDir, routes, prerender }) {
    const template = fs.readFileSync(path.join(outDir, 'index.html'), 'utf8');
    for (const route of ['/', ...routes]) {
        // The URL the site's pages have always been rendered with: no trailing slash (normalizePath takes both).
        const url = route.replace(/\/$/, '') || '/';
        const file = path.join(outDir, url, 'index.html');
        fs.mkdirSync(path.dirname(file), { recursive: true });
        fs.writeFileSync(file, renderPage(template, await renderOf(prerender, url)));
    }
}
