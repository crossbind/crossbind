import fs from 'node:fs';
import { createRequire } from 'node:module';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

// node scripts/site/check-overflow.mjs [--rtl] <base-url> <out-dir> <path> ...: opens each path of a running site (the
// landing's preview or dev server) at the widths phones, tablets and desktops have, and fails where the page scrolls
// sideways or a text runs out of its box. It saves a screenshot of the first screen at each width to <out-dir> and lists
// how many lines the page's headline takes, so a translation can be held against the English at every width. --rtl
// lays each page out from the right before its scripts run, as a right-to-left language's pages are, so an English page
// shows what such a translation needs before one exists.

const WIDTHS = [320, 375, 768, 1024, 1280, 1366, 1440, 1920];
const heightOf = (width) => (width === 1366 ? 768 : 900);

const log = (message) => process.stderr.write(`${message}\n`);

export const rightToLeft = (html) => html.replace(/<html lang="([^"]*)">/, '<html lang="$1" dir="rtl">');

// How far the page scrolls sideways, the text that runs out of its box or past the screen's edge, the left one too on a
// right-to-left page (code and anything that scrolls on its own excepted), and the headline's lines.
const measure = () => {
    const doc = document.documentElement;
    const isRtl = getComputedStyle(doc).direction === 'rtl';
    const spills = [];
    for (const element of document.querySelectorAll('body *')) {
        const style = getComputedStyle(element);
        if (style.display === 'none' || style.visibility === 'hidden') continue;
        if (![...element.childNodes].some((node) => node.nodeType === Node.TEXT_NODE && node.textContent.trim())) continue;
        if (element.closest('pre, code, [role="tabpanel"], .turbo-menu')) continue;
        let scroller = element;
        while (scroller && !['auto', 'scroll'].includes(getComputedStyle(scroller).overflowX)) scroller = scroller.parentElement;
        if (scroller) continue;
        const rect = element.getBoundingClientRect();
        if (rect.width === 0) continue;
        const spill = Math.max(
            element.scrollWidth - element.clientWidth,
            Math.round(rect.right - doc.clientWidth),
            isRtl ? Math.round(-rect.left) : 0,
        );
        if (spill > 1) spills.push(`${element.tagName.toLowerCase()} "${element.textContent.trim().slice(0, 50)}" by ${spill}px`);
    }
    const h1 = document.querySelector('h1');
    // Its text's lines, counted from the text alone: a sentence the hero keeps whole is an inline-block, whose own box
    // starts a little above its first line.
    let lines = null;
    if (h1) {
        const tops = [];
        const walker = document.createTreeWalker(h1, NodeFilter.SHOW_TEXT);
        for (let node = walker.nextNode(); node; node = walker.nextNode()) {
            const range = document.createRange();
            range.selectNodeContents(node);
            tops.push(...[...range.getClientRects()].filter((rect) => rect.width > 1).map((rect) => rect.top));
        }
        const lineHeight = parseFloat(getComputedStyle(h1).lineHeight);
        lines = tops.sort((a, b) => a - b).filter((top, index) => index === 0 || top - tops[index - 1] > lineHeight / 2).length;
    }
    return { sideways: doc.scrollWidth - doc.clientWidth, spills: spills.slice(0, 8), lines };
};

export async function checkOverflow({ baseUrl, outDir, paths, rtl = false }) {
    const { chromium } = createRequire(import.meta.url)('@playwright/test');
    fs.mkdirSync(outDir, { recursive: true });
    const browser = await chromium.launch();
    const results = [];
    try {
        for (const target of paths) {
            for (const width of WIDTHS) {
                const page = await browser.newPage({ viewport: { width, height: heightOf(width) } });
                const errors = [];
                page.on('pageerror', (error) => errors.push(error.message));
                const url = new URL(target, baseUrl).href;
                if (rtl) {
                    await page.route(
                        (candidate) => candidate.href === url,
                        async (route) => {
                            const response = await route.fetch();
                            await route.fulfill({ response, body: rightToLeft(await response.text()) });
                        },
                    );
                }
                await page.goto(url, { waitUntil: 'networkidle' });
                await page.evaluate(() => document.fonts.ready);
                const result = await page.evaluate(measure);
                await page.screenshot({ path: path.join(outDir, `${target.replace(/\W+/g, '_').replace(/^_|_$/g, '') || 'home'}-${width}.png`) });
                results.push({ target, width, ...result, errors });
                await page.close();
            }
        }
    } finally {
        await browser.close();
    }
    return results;
}

async function main(argv) {
    const rtl = argv.includes('--rtl');
    const [baseUrl, outDir, ...paths] = argv.filter((arg) => arg !== '--rtl');
    if (!baseUrl || !outDir || !paths.length) throw new Error('usage: node scripts/site/check-overflow.mjs [--rtl] <base-url> <out-dir> <path> ...');
    const results = await checkOverflow({
        baseUrl,
        outDir: path.resolve(outDir),
        paths,
        rtl,
    });
    const failed = results.filter(({ sideways, spills, errors }) => sideways > 0 || spills.length || errors.length);
    for (const { target, width, sideways, spills, lines, errors } of results) {
        const problems = [
            sideways > 0 ? `scrolls sideways by ${sideways}px` : '',
            ...spills.map((spill) => `spills: ${spill}`),
            ...errors.map((error) => `error: ${error}`),
        ];
        log(`${target} @${width}: ${problems.filter(Boolean).join('; ') || 'fits'}${lines === null ? '' : `, headline in ${lines} lines`}`);
    }
    if (failed.length) throw new Error(`${failed.length} of ${results.length} views do not fit; screenshots in ${outDir}.`);
    log(`All ${results.length} views fit${rtl ? ' right to left' : ''}; screenshots in ${outDir}.`);
}

if (process.argv[1] && path.resolve(process.argv[1]) === fileURLToPath(import.meta.url)) {
    main(process.argv.slice(2)).catch((error) => {
        log(`check-overflow: ${error.message}`);
        process.exit(1);
    });
}
