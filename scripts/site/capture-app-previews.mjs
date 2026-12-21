import crypto from 'node:crypto';
import fs from 'node:fs';
import { createRequire } from 'node:module';
import path from 'node:path';
import { setTimeout as sleep } from 'node:timers/promises';
import { fileURLToPath, pathToFileURL } from 'node:url';
import { APP_LIST, appHref, PREVIEW_HEIGHT, PREVIEW_THEMES, PREVIEW_WIDTH, previewOf } from '../../landing/src/apps/appList.js';
import { RECORD_NAME, REPOSITORY_ROOT, treeHash } from './build-example-demos.mjs';

// The pictures on /examples/: every library app run once on its own page in each theme, its output saved as the WebP
// its card shows. `pnpm run previews` runs this under prepare-site, which it needs to start the landing dev
// server, once `pnpm run demos` has built the modules the apps load; the deploy check (assertAppPreviews) refuses a
// site that lacks a picture. --base-url points it at a site that is already running, --only at some of the apps.
// A picture can be kept while its app and the library module it runs are unchanged.

const LANDING = path.join(REPOSITORY_ROOT, 'landing');
const PUBLIC_DIR = path.join(LANDING, 'public');
const VIEWPORT = { width: 1400, height: 1000 };
const PIXEL_RATIO = 2;
const INSET = 24;
const RUN_TIMEOUT_MS = 120_000;
const SETTLE_MS = 1500;
const QUALITY = 0.82;
const ATTEMPTS = 3;
const RETRY_PAUSE_MS = 5000;
// The site's sticky header would cover the top of an output in the screenshot.
const STATIC_HEADER = 'header { position: static !important; }';
// landing/src/theme.js's THEME_KEY; that module imports Preact, so Node cannot load it.
const THEME_KEY = 'crossbind.landing.theme';

const log = (message) => process.stderr.write(`${message}\n`);
const firstLine = (error) => error.message.split('\n')[0];

// How much of a width x height screenshot the preview shows: its full width, from the top, where an app puts its
// result first. A tall output is cut at the bottom; a short one leaves the rest of the frame to its background, so
// no line loses its start and every preview shows text at the same size.
export function previewArea(width, height, frameWidth, frameHeight) {
    const scale = frameWidth / width;
    const shown = Math.min(height, frameHeight / scale);
    return { width, height: shown, drawnHeight: shown * scale };
}

function hasPicture(root, href) {
    const file = fs.statSync(path.join(root, href), { throwIfNoEntry: false });
    return file?.isFile() && file.size > 0;
}

// The pictures of the apps that are missing under root: public/ before a build, dist/ after it.
export const missingPreviews = (root) =>
    APP_LIST.flatMap((app) => PREVIEW_THEMES.map((theme) => previewOf(app.id, theme))).filter((href) => !hasPicture(root, href));

export function assertAppPreviews(distRoot) {
    const missing = missingPreviews(distRoot);
    if (missing.length) {
        const more = missing.length > 3 ? ` and ${missing.length - 3} more` : '';
        throw new Error(`app pictures are missing: ${missing.slice(0, 3).join(', ')}${more}; run pnpm run previews before the build.`);
    }
    return APP_LIST.length;
}

// Only the output inside AppCard is pictured, in English. Edits to the guide, other pages, translations
// and tests should not send every app back through the browser.
const SHARED_INPUTS = [
    'scripts/site/capture-app-previews.mjs',
    'landing/src/apps/appList.js',
    'landing/src/apps/AppCard.jsx',
    'landing/src/apps/controls.jsx',
    'landing/src/apps/registry.jsx',
    'landing/src/pages/ExamplePage.jsx',
    'landing/src/pages/examples.js',
    'landing/src/live/runtime.js',
    'landing/src/demos.js',
    'landing/src/i18n/context.jsx',
    'landing/src/i18n/index.js',
    'landing/src/theme.js',
    'landing/src/fonts.css',
    'landing/src/styles.css',
    'tooling/learn/src/inline.jsx',
];

// Beside the pictures previewOf names: what they were taken from.
export const previewsRecord = (publicDir = PUBLIC_DIR) => path.join(publicDir, 'examples', 'apps', 'previews.json');

// Each family shares one module and one JSX entry, sometimes with a directory of its own.
// A PR shard only needs the records of the modules it built.
function previewFingerprints(apps, root, publicDir) {
    const shared = treeHash(SHARED_INPUTS, root);
    const fingerprints = {};
    for (const family of new Set(apps.map((app) => app.family))) {
        const record = path.join(publicDir, 'examples', `lib-${family}`, RECORD_NAME);
        if (!fs.existsSync(record)) continue;
        const source = `landing/src/apps/${family}`;
        const code = treeHash([`${source}.jsx`, source], root);
        fingerprints[family] = crypto.createHash('sha256').update(shared).update(code).update(fs.readFileSync(record)).digest('hex');
    }
    return fingerprints;
}

function readFingerprints(publicDir) {
    try {
        return JSON.parse(fs.readFileSync(previewsRecord(publicDir), 'utf8'))?.fingerprints ?? {};
    } catch (error) {
        if (error.code === 'ENOENT' || error instanceof SyntaxError) return {};
        throw error;
    }
}

// CI checks this before prepare-site resolves the live catalogs. A manual --only or --base-url
// still forces a capture. Only a complete local run can replace the record.
export function planAppPreviews({ baseUrl, only, reuse = false } = {}, root = REPOSITORY_ROOT) {
    const unknown = (only ?? []).filter((id) => !APP_LIST.some((app) => app.id === id));
    if (unknown.length) throw new Error(`there is no app ${unknown.join(', ')}.`);
    const apps = only ? APP_LIST.filter((app) => only.includes(app.id)) : APP_LIST;
    const publicDir = path.join(root, 'landing', 'public');
    const check = !baseUrl && (!only || reuse);
    const fingerprints = check ? previewFingerprints(apps, root, publicDir) : {};
    const previous = check ? readFingerprints(publicDir) : {};
    const batches = PREVIEW_THEMES.map((theme) => ({
        theme,
        apps: apps.filter(({ id, family }) => {
            if (!fingerprints[family] || fingerprints[family] !== previous[family]) return true;
            return !hasPicture(publicDir, previewOf(id, theme));
        }),
    })).filter((batch) => batch.apps.length);
    const pending = batches.reduce((count, batch) => count + batch.apps.length, 0);
    return { batches, pending, kept: apps.length * PREVIEW_THEMES.length - pending, fingerprints };
}

// No file watching: an edit during the capture would reload the page under it.
async function startSite() {
    const require = createRequire(path.join(LANDING, 'package.json'));
    const { createServer } = await import(pathToFileURL(require.resolve('vite')).href);
    const server = await createServer({
        root: LANDING,
        configFile: path.join(LANDING, 'vite.config.js'),
        logLevel: 'warn',
        server: { host: '127.0.0.1', port: 0, watch: null },
    });
    await server.listen();
    return { url: server.resolvedUrls.local[0], close: () => server.close() };
}

// The workspace has Playwright through the e2e packages; a machine that never downloaded its browser has Chrome.
async function launchBrowser() {
    const require = createRequire(path.join(REPOSITORY_ROOT, 'e2e', 'web-vite', 'package.json'));
    const { chromium } = require('@playwright/test');
    return chromium.launch().catch(() => chromium.launch({ channel: 'chrome' }));
}

async function openAppPage(page, siteUrl, app) {
    const href = appHref(app.id);
    await page.goto(new URL(href, siteUrl).href, { waitUntil: 'networkidle' });
    await page.addStyleTag({ content: STATIC_HEADER });
    if (!(await page.locator(`article[data-app="${app.id}"]`).count()))
        throw new Error(`${href} shows no app; build its module first (pnpm run demos)`);
}

// Every app shows itself at work from its first run button, on the sample it opens with.
async function runApp(page, card, app) {
    await card.locator('[data-run]:not([disabled])').first().click();
    await page.waitForFunction((id) => !['idle', 'running'].includes(document.querySelector(`article[data-app="${id}"]`)?.dataset.status), app.id, {
        timeout: RUN_TIMEOUT_MS,
    });
    const status = await card.getAttribute('data-status');
    if (status !== 'ready') throw new Error(`the run ended ${status}`);
}

// The output is drawn inset on its card's background, so it does not touch the frame. PNG keeps its width and height
// at bytes 16 and 20.
async function toWebp(converter, png, background) {
    const base64 = await converter.evaluate(
        async ({ source, area, fill, width, height, inset, quality }) => {
            const image = new Image();
            image.src = `data:image/png;base64,${source}`;
            await image.decode();
            const canvas = document.createElement('canvas');
            canvas.width = width;
            canvas.height = height;
            const context = canvas.getContext('2d');
            context.fillStyle = fill;
            context.fillRect(0, 0, width, height);
            context.imageSmoothingQuality = 'high';
            context.drawImage(image, 0, 0, area.width, area.height, inset, inset, width - 2 * inset, area.drawnHeight);
            return canvas.toDataURL('image/webp', quality).split(',')[1];
        },
        {
            source: png.toString('base64'),
            area: previewArea(png.readUInt32BE(16), png.readUInt32BE(20), PREVIEW_WIDTH - 2 * INSET, PREVIEW_HEIGHT - INSET),
            fill: background,
            width: PREVIEW_WIDTH,
            height: PREVIEW_HEIGHT,
            inset: INSET,
            quality: QUALITY,
        },
    );
    return Buffer.from(base64, 'base64');
}

// A page that reloads under the run (a late dependency optimisation, say) shows the app as it was before it; the
// status read after the screenshot catches that.
async function captureApp(page, converter, app, theme) {
    const card = page.locator(`article[data-app="${app.id}"]`);
    await card.scrollIntoViewIfNeeded();
    await runApp(page, card, app);
    await page.waitForTimeout(SETTLE_MS);
    const png = await card.locator('[data-output]').screenshot();
    if ((await card.getAttribute('data-status')) !== 'ready') throw new Error('the page reset during the run');
    const background = await card.evaluate((element) => getComputedStyle(element).backgroundColor);
    const file = path.join(PUBLIC_DIR, previewOf(app.id, theme));
    fs.mkdirSync(path.dirname(file), { recursive: true });
    fs.writeFileSync(file, await toWebp(converter, png, background));
}

// Each try opens the app's page in a tab of its own, so a page left half loaded or reloading cannot spoil the next. A
// dev server that drops its connections for a moment (on a busy CI runner, say) fails every try at once, so a try
// after a failed one waits first.
async function captureWithRetry(context, converter, siteUrl, app, theme) {
    for (let attempt = 1; attempt <= ATTEMPTS; attempt += 1) {
        if (attempt > 1) await sleep(RETRY_PAUSE_MS);
        const started = Date.now();
        const page = await context.newPage();
        try {
            await openAppPage(page, siteUrl, app);
            await captureApp(page, converter, app, theme);
            log(`${app.id} (${theme}): captured in ${((Date.now() - started) / 1000).toFixed(1)} s`);
            return true;
        } catch (error) {
            log(`${app.id} (${theme}): attempt ${attempt} failed (${firstLine(error)})`);
        } finally {
            await page.close();
        }
    }
    return false;
}

// The site opens light unless a visitor chose dark, which it keeps in local storage, so each theme is a browser
// context of its own with that choice made.
async function captureTheme(browser, converter, siteUrl, apps, theme) {
    const context = await browser.newContext({ viewport: VIEWPORT, deviceScaleFactor: PIXEL_RATIO });
    await context.addInitScript(([key, choice]) => localStorage.setItem(key, choice), [THEME_KEY, theme]);
    const failed = [];
    for (const app of apps) {
        if (!(await captureWithRetry(context, converter, siteUrl, app, theme))) failed.push(`${app.id} (${theme})`);
    }
    await context.close();
    return failed;
}

export async function captureAppPreviews(options = {}) {
    const { baseUrl, only } = options;
    const { batches, pending, kept, fingerprints } = planAppPreviews(options);
    if (!pending) return { captured: 0, kept, failed: [] };
    const site = baseUrl ? { url: baseUrl, close: async () => {} } : await startSite();
    try {
        const browser = await launchBrowser();
        try {
            const converter = await browser.newPage();
            const failed = [];
            for (const { theme, apps } of batches) failed.push(...(await captureTheme(browser, converter, site.url, apps, theme)));
            if (!only && !baseUrl && !failed.length) fs.writeFileSync(previewsRecord(), `${JSON.stringify({ fingerprints })}\n`);
            return { captured: pending - failed.length, kept, failed };
        } finally {
            await browser.close();
        }
    } finally {
        await site.close();
    }
}

async function main(argv) {
    const valueOf = (flag) => {
        const index = argv.indexOf(flag);
        return index === -1 ? undefined : argv[index + 1];
    };
    const { captured, kept, failed } = await captureAppPreviews({
        baseUrl: valueOf('--base-url'),
        only: valueOf('--only')?.split(','),
        reuse: argv.includes('--reuse'),
    });
    log(`Captured ${captured} app pictures, kept ${kept}.`);
    if (failed.length) throw new Error(`no picture of ${failed.join(', ')}.`);
}

if (process.argv[1] && path.resolve(process.argv[1]) === fileURLToPath(import.meta.url)) {
    main(process.argv.slice(2)).catch((error) => {
        log(`capture-app-previews: ${error.message}`);
        process.exit(1);
    });
}
