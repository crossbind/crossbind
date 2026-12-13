import fs from 'node:fs';
import { createRequire } from 'node:module';
import os from 'node:os';
import path from 'node:path';
import { fileURLToPath, pathToFileURL } from 'node:url';

// node scripts/site/render-share-image.mjs [<code> ...] [--out <dir>]: draws each language's share image, 1200 by 630
// as index.html states, landing/public/og.png for English and landing/public/<code>/og.png for another language (every
// language when none is named). It shows the headline, a short summary, three claims and the create command in the site's
// fonts and light colours, from the right for a right-to-left language. A headline part wider than its line takes a
// smaller size, down to the last of HEADLINE_SIZES, and a language whose words still do not fit fails, naming what
// spills. It needs the site prepared (generated/, written by the landing's dev or build),
// whose release the create command names: draw the images again when the site's channel changes, as the command's
// @beta goes with it.

const REPOSITORY_ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..', '..');
const LANDING = path.join(REPOSITORY_ROOT, 'landing');
const SIZE = { width: 1200, height: 630 };
const PADDING = { x: 78, y: 64 };
const HEADLINE_SIZES = [64, 60, 56, 52, 48, 44, 40];
const CLAIM_STYLES = fs.readFileSync(path.join(LANDING, 'src', 'hero-claims.css'), 'utf8');
const FONTS = [
    '@fontsource/geist/600.css',
    '@fontsource/geist/500.css',
    '@fontsource/geist/400.css',
    '@fontsource/geist-mono/400.css',
    '@fontsource-variable/readex-pro/wght.css',
].map((file) => path.join(LANDING, 'node_modules', file));
// The logo as Logo.jsx draws it on a light page.
const LOGO =
    '<svg width="40" height="40" viewBox="0 0 24 24" fill="none"><defs><linearGradient id="g" x1="4" y1="4" x2="20" y2="20" gradientUnits="userSpaceOnUse"><stop stop-color="#1e6bb8"/><stop offset="1" stop-color="#6d28d9"/></linearGradient></defs><path d="M20.4 3.6 L14.3 9.7 M9.7 14.3 L3.6 20.4" stroke="url(#g)" stroke-width="3.8" stroke-linecap="round"/><path d="M3.6 3.6 L20.4 20.4" stroke="#166534" stroke-width="3.8" stroke-linecap="round"/></svg>';

const log = (message) => process.stderr.write(`${message}\n`);
const escapeHtml = (text) => text.replaceAll('&', '&amp;').replaceAll('<', '&lt;').replaceAll('>', '&gt;').replaceAll('"', '&quot;');

const { DEFAULT_LANGUAGE, directionOf, LANGUAGES, loadLanguage, translate } = await import(
    pathToFileURL(path.join(LANDING, 'src', 'i18n', 'index.js')).href
);
const { CREATE_COMMAND, HERO_CLAIMS, HERO_HEADLINE, OG_SUMMARY, ogImagePath } = await import(
    pathToFileURL(path.join(LANDING, 'src', 'data.js')).href
);

export function shareCopy(lang) {
    const [lead, accent] = translate(lang, HERO_HEADLINE).split('\n');
    const claims = HERO_CLAIMS.map(({ label }) => translate(lang, label));
    return { lead, accent, summary: translate(lang, OG_SUMMARY), claims, command: CREATE_COMMAND };
}

export function shareImageHtml(lang, { lead, accent, summary, claims, command }, dir = directionOf(lang), size = HEADLINE_SIZES[0]) {
    const fonts = FONTS.map((file) => `<link rel="stylesheet" href="${pathToFileURL(file).href}">`).join('');
    const badges = claims.map((label, index) => {
        const icon = `<svg width="17" height="17" viewBox="0 0 24 24" aria-hidden="true"><path d="${HERO_CLAIMS[index].path}"/></svg>`;
        return `<li>${icon}${escapeHtml(label)}</li>`;
    });
    return `<!doctype html><html lang="${lang}"${dir ? ` dir="${dir}"` : ''}><head><meta charset="utf-8">${fonts}<style>
* { box-sizing: border-box; margin: 0; }
body { width: ${SIZE.width}px; height: ${SIZE.height}px; background: #fff; color: #0a0a0a; font-family: 'Geist', 'Readex Pro Variable', sans-serif; padding: ${PADDING.y}px ${PADDING.x}px; display: flex; flex-direction: column; }
.brand { display: flex; align-items: center; gap: 14px; font-weight: 600; font-size: 33px; letter-spacing: -0.02em; }
h1 { font-weight: 600; font-size: ${size}px; line-height: 1.2; letter-spacing: -0.04em; margin-top: 26px; }
h1 span { color: #166534; }
.summary { width: max-content; margin-top: 12px; color: #525560; font-size: 30px; line-height: 1.2; letter-spacing: -0.015em; white-space: nowrap; }
/* Arabic takes none of the site's tracking, which is drawn for Latin (styles.css). */
h1:lang(ar), .summary:lang(ar) { letter-spacing: 0; }
${CLAIM_STYLES}
.hero-claims {
    --hero-ink: #0a0a0a; --hero-soft: #525560; --hero-accent: #166534;
    align-self: flex-start; width: max-content; padding: 0; margin-top: 12px;
    gap: 14px; font-size: 13.5px; white-space: nowrap; zoom: 2;
}
.command { align-self: flex-start; margin-top: 64px; padding: 20px 26px; background: #f6f8fa; border: 1px solid rgba(0,0,0,0.13); border-radius: 10px; font-family: 'Geist Mono', monospace; font-size: 26px; direction: ltr; unicode-bidi: isolate; }
</style></head><body>
<div class="brand">${LOGO}<span>crossbind</span></div>
<h1>${escapeHtml(lead)}<br><span>${escapeHtml(accent)}</span></h1>
<p class="summary">${escapeHtml(summary)}</p>
<ul class="hero-claims">${badges.join('')}</ul>
<div class="command">${escapeHtml(command)}</div>
</body></html>`;
}

// Where a drawn image breaks its frame: a line that wraps or runs past a side's margin, or a bottom below the margin.
const measure = ({ width, height, x, y }) => {
    const problems = [];
    const linesOf = (element) => {
        const range = document.createRange();
        range.selectNodeContents(element);
        return new Set([...range.getClientRects()].filter((rect) => rect.width > 1).map((rect) => Math.round(rect.top))).size;
    };
    // Scale the badges as a group after the fonts load. A long translation never shrinks the headline.
    const claims = document.querySelector('.hero-claims');
    const available = width - 2 * x;
    for (let percent = 195; percent >= 130 && claims.getBoundingClientRect().width > available; percent -= 5) {
        claims.style.zoom = `${percent}%`;
    }
    for (const element of document.querySelectorAll('h1, .summary, .hero-claims, .command')) {
        const rect = element.getBoundingClientRect();
        if (rect.right > width - x + 1) problems.push(`"${element.textContent}" runs ${Math.round(rect.right - (width - x))}px past the margin`);
        if (rect.left < x - 1) problems.push(`"${element.textContent}" runs ${Math.round(x - rect.left)}px past the left margin`);
    }
    if (linesOf(document.querySelector('h1')) > 2) problems.push('the headline takes more than two lines');
    const bottom = Math.max(...[...document.body.children].map((element) => element.getBoundingClientRect().bottom));
    if (bottom > height - y + 1) problems.push(`the text ends ${Math.round(bottom - (height - y))}px below the margin`);
    return problems;
};

export async function renderShareImages({ codes, outDir = path.join(LANDING, 'public') }) {
    const missing = FONTS.filter((file) => !fs.existsSync(file));
    if (missing.length) throw new Error(`no ${missing.map((file) => path.relative(LANDING, file)).join(', ')}: install the landing's dependencies.`);
    const { chromium } = createRequire(import.meta.url)('@playwright/test');
    const dir = fs.mkdtempSync(path.join(os.tmpdir(), 'share-image-'));
    const browser = await chromium.launch();
    const written = [];
    try {
        const page = await browser.newPage({ viewport: SIZE, deviceScaleFactor: 1 });
        for (const code of codes) {
            if (!LANGUAGES.some((language) => language.code === code))
                throw new Error(`${code} is not one of the site's languages (landing/src/i18n/index.js).`);
            await loadLanguage(code);
            const html = path.join(dir, `${code}.html`);
            let problems = [];
            for (const size of HEADLINE_SIZES) {
                fs.writeFileSync(html, shareImageHtml(code, shareCopy(code), directionOf(code), size));
                await page.goto(pathToFileURL(html).href);
                await page.evaluate(() => document.fonts.ready);
                problems = await page.evaluate(measure, { ...SIZE, ...PADDING });
                if (!problems.length) break;
            }
            if (problems.length) throw new Error(`the ${code} share image does not fit: ${problems.join('; ')}.`);
            const target = path.join(outDir, ogImagePath(code));
            fs.mkdirSync(path.dirname(target), { recursive: true });
            await page.screenshot({ path: target });
            written.push(target);
        }
    } finally {
        await browser.close();
        fs.rmSync(dir, { recursive: true, force: true });
    }
    return written;
}

export function argumentsOf(argv) {
    const outAt = argv.indexOf('--out');
    const named = outAt === -1 ? argv : argv.toSpliced(outAt, 2);
    return {
        codes: named.length ? named : [DEFAULT_LANGUAGE, ...LANGUAGES.map(({ code }) => code).filter((code) => code !== DEFAULT_LANGUAGE)],
        outDir: outAt === -1 ? undefined : path.resolve(argv[outAt + 1]),
    };
}

async function main(argv) {
    for (const file of await renderShareImages(argumentsOf(argv)))
        log(`Drew ${file.startsWith(REPOSITORY_ROOT) ? path.relative(REPOSITORY_ROOT, file) : file}.`);
}

if (process.argv[1] && path.resolve(process.argv[1]) === fileURLToPath(import.meta.url)) {
    main(process.argv.slice(2)).catch((error) => {
        log(`render-share-image: ${error.message}`);
        process.exit(1);
    });
}
