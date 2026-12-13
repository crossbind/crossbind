import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath, pathToFileURL } from 'node:url';

// Static integrity check for the built site (landing/dist): every internal link and anchor
// resolves to a prerendered page, every link stays in its page's language, every redirect lands
// on a real page without chaining, the routes the site promises exist, and llms.txt is a text
// file rather than an HTML fallback.

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..', '..');
const DIST = path.resolve(process.argv[2] ?? path.join(ROOT, 'landing', 'dist'));
export const REQUIRED_ROUTES = [
    '/',
    '/guide/',
    '/guide/quick-start/',
    '/extensions/',
    '/agent/',
    '/setup.md',
    '/agent/prompt.md',
    '/reference/js/init-native.md',
    '/changelog/',
    '/llms.txt',
    '/sitemap.xml',
    '/robots.txt',
    '/.well-known/apple-app-site-association',
    '/.well-known/assetlinks.json',
    '/.well-known/security.txt',
    '/.well-known/agent-skills/index.json',
    '/.well-known/agent-skills/crossbind.tar.gz',
    '/.well-known/ai-catalog.json',
    '/.well-known/api-catalog',
    '/libraries.json',
    '/openapi.json',
    '/search-index/en.json',
    '/playground/sandbox.html',
];

const HREF = /\b(?:href|src)="([^"]*)"/g;
const ID = /\bid="([^"]+)"/g;
const ANCHOR = /<a\b[^>]*>/g;
const LANGUAGE = /<html\b[^>]*\blang="([^"]+)"/;
// Cloudflare Pages counts every rule from the first with a splat or placeholder on as dynamic, takes this many of them
// and drops the rest of the file.
const DYNAMIC_REDIRECT_LIMIT = 100;
const isDynamicRedirect = (from) => from.includes('*') || from.includes('/:');
const attributeOf = (tag, name) => tag.match(new RegExp(`\\s${name}="([^"]*)"`))?.[1];

function walk(directory) {
    const files = [];
    for (const entry of fs.readdirSync(directory, { withFileTypes: true })) {
        const absolute = path.join(directory, entry.name);
        if (entry.isDirectory()) files.push(...walk(absolute));
        else files.push(absolute);
    }
    return files;
}

function routeToFile(route, dist = DIST) {
    const clean = route.split('#')[0].split('?')[0];
    const candidates = clean.endsWith('/') ? [path.join(dist, clean, 'index.html')] : [path.join(dist, clean), path.join(dist, clean, 'index.html')];
    return candidates.find((candidate) => fs.existsSync(candidate) && fs.statSync(candidate).isFile()) ?? null;
}

function routeOf(file, dist = DIST) {
    const relative = path.relative(dist, file).split(path.sep).join('/');
    return relative.endsWith('index.html') ? `/${relative.slice(0, -'index.html'.length)}` : `/${relative}`;
}

const ENTITIES = { '&amp;': '&', '&#39;': "'", '&quot;': '"' };

export function decode(value) {
    return value.replace(/&(?:amp|#39|quot);/g, (entity) => ENTITIES[entity]);
}

export function checkSite(dist = DIST, { pageAnchors = new Map() } = {}) {
    const failures = [];
    // /examples/<id>/ holds the example apps built for the page (their own bundles, verified in a
    // browser by build-example-demos.mjs); they are not site pages and use root-relative assets.
    const isDemoApp = (file) => /^examples\/[^/]+\//.test(path.relative(dist, file));
    const pages = walk(dist).filter((file) => file.endsWith('.html') && !isDemoApp(file));
    const ids = new Map();
    const languages = new Map();
    for (const file of pages) {
        const html = fs.readFileSync(file, 'utf8');
        ids.set(file, new Set([...html.matchAll(ID)].map((match) => match[1])));
        languages.set(file, html.match(LANGUAGE)?.[1]);
    }
    const isOutside = (raw) => !raw || raw.startsWith('http') || raw.startsWith('mailto:') || raw.startsWith('data:') || raw.startsWith('//');
    // The file a link's target on the page `file`, at `here`, opens, resolved as a browser does: `../` on /tr/guide/ is
    // /tr/. An empty target is the page itself.
    const fileOf = (target, file, here) =>
        target === '' ? file : routeToFile(decodeURIComponent(new URL(target, `https://crossbind.dev${here}`).pathname), dist);

    for (const route of REQUIRED_ROUTES) {
        if (!routeToFile(route, dist)) failures.push(`required route ${route} is not in the build`);
    }
    const llms = path.join(dist, 'llms.txt');
    if (fs.existsSync(llms) && /^\s*<!doctype html/i.test(fs.readFileSync(llms, 'utf8'))) failures.push('llms.txt is HTML, not text');

    for (const file of pages) {
        const html = fs.readFileSync(file, 'utf8');
        const here = routeOf(file, dist);
        for (const match of html.matchAll(HREF)) {
            const raw = decode(match[1]);
            if (isOutside(raw)) continue;
            const [target, anchor] = raw.split('#');
            const targetFile = fileOf(target, file, here);
            if (!targetFile) {
                failures.push(`${here} links to ${raw}, which is not in the build`);
                continue;
            }
            if (anchor && targetFile.endsWith('.html') && !ids.get(targetFile)?.has(anchor)) {
                failures.push(`${here} links to ${raw}, but that anchor does not exist`);
            }
        }
        // A page's links stay in its language, its <html lang>. A link to another language's page states that choice
        // with hreflang, as the language menu's do; one without it is a link that lost its language.
        const language = languages.get(file);
        for (const [tag] of html.matchAll(ANCHOR)) {
            const raw = decode(attributeOf(tag, 'href') ?? '');
            if (isOutside(raw)) continue;
            const targetLanguage = languages.get(fileOf(raw.split('#')[0], file, here));
            if (!language || !targetLanguage || targetLanguage === language || attributeOf(tag, 'hreflang') === targetLanguage) continue;
            failures.push(
                `${here} (${language}) links to ${raw}, a page in ${targetLanguage}; a link to another language names it with hreflang="${targetLanguage}"`,
            );
        }
    }

    const redirects = path.join(dist, '_redirects');
    if (fs.existsSync(redirects)) {
        const rules = fs
            .readFileSync(redirects, 'utf8')
            .split('\n')
            .map((line) => line.trim())
            .filter((line) => line && !line.startsWith('#'))
            .map((line) => line.split(/\s+/));
        const sources = new Set(rules.map(([from]) => from));
        const firstDynamic = rules.findIndex(([from = '']) => isDynamicRedirect(from));
        const counted = rules.slice(firstDynamic < 0 ? rules.length : firstDynamic);
        for (const [from] of counted.filter(([from = '']) => !isDynamicRedirect(from)))
            failures.push(
                `_redirects: ${from} comes after a rule with a splat or placeholder, so Cloudflare counts it as dynamic; move it above them`,
            );
        if (counted.length > DYNAMIC_REDIRECT_LIMIT)
            failures.push(
                `_redirects: ${counted.length} rules with a splat or placeholder, over Cloudflare's ${DYNAMIC_REDIRECT_LIMIT} dynamic rules: it drops the rest`,
            );
        for (const [from, to, status] of rules) {
            if (!from?.startsWith('/') || !to) failures.push(`_redirects: malformed rule "${from} ${to}"`);
            // A page of this site moves for good; a path handed to another origin may move again.
            const statuses = to?.startsWith('/') ? ['301'] : ['301', '302'];
            if (status && !statuses.includes(status))
                failures.push(`_redirects: ${from} uses status ${status}; only ${statuses.join(' or ')} is expected`);
            if (from === to) failures.push(`_redirects: ${from} redirects to itself`);
            if (routeToFile(from, dist) && !from.includes('*')) failures.push(`_redirects: ${from} shadows a real page`);
            if (to.startsWith('/')) {
                if (sources.has(to)) failures.push(`_redirects: ${from} -> ${to} chains into another redirect`);
                if (!to.includes(':splat') && !routeToFile(to, dist))
                    failures.push(`_redirects: ${from} -> ${to}, but that page is not in the build`);
            }
        }
    }

    // Search results link to /<page>#<h2 id> straight from the page objects, not from rendered
    // HTML, so a custom page layout that drops a heading id breaks a link no static scan sees.
    for (const [href, anchorIds] of pageAnchors) {
        const file = routeToFile(href, dist);
        if (!file) continue;
        for (const id of anchorIds) {
            if (!ids.get(file)?.has(id)) failures.push(`search would link to ${href}#${id}, but that id is not rendered`);
        }
    }

    const sitemap = path.join(dist, 'sitemap.xml');
    if (fs.existsSync(sitemap)) {
        for (const match of fs.readFileSync(sitemap, 'utf8').matchAll(/<loc>https:\/\/crossbind\.dev([^<]*)<\/loc>/g)) {
            if (!routeToFile(match[1], dist)) failures.push(`sitemap lists ${match[1]}, which is not in the build`);
        }
    }
    return { pages: pages.length, failures };
}

// The page objects need the generated modules a build leaves behind; without them the anchor
// check is skipped and said so.
async function loadPageAnchors() {
    const generated = path.join(ROOT, 'landing', 'generated', 'release-snapshot.js');
    if (!fs.existsSync(generated)) {
        process.stderr.write('note: landing/generated is missing, search-anchor check skipped\n');
        return new Map();
    }
    const { SITE_PAGES } = await import(pathToFileURL(path.join(ROOT, 'landing', 'src', 'site-pages.js')).href);
    return new Map(SITE_PAGES.map((page) => [page.href, page.blocks.filter((block) => block.type === 'h2' && block.id).map((block) => block.id)]));
}

if (process.argv[1] && path.resolve(process.argv[1]) === fileURLToPath(import.meta.url)) {
    const { pages, failures } = checkSite(DIST, { pageAnchors: await loadPageAnchors() });
    if (failures.length) {
        process.stderr.write(`Site check failed (${pages} pages):\n- ${failures.join('\n- ')}\n`);
        process.exit(1);
    }
    process.stdout.write(
        `Site check passed: ${pages} pages, every internal link, anchor, redirect and sitemap entry resolves, and every link stays in its page's language.\n`,
    );
}
