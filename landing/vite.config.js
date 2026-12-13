import { existsSync, mkdirSync, readFileSync, writeFileSync } from 'node:fs';
import { dirname, resolve } from 'node:path';
import { pathToFileURL } from 'node:url';
import { defineConfig } from 'vite';
import preact from '@preact/preset-vite';
import { prerenderPages } from '../scripts/site/prerender-pages.mjs';
import { sandboxPage } from '../tooling/learn/vite.js';
// Both of these read the generated release snapshot (landing/generated/release-snapshot.js), which
// `pnpm run resolve:release` writes before dev and build. A missing-module error here means that
// step did not run, or the release metadata failed verification and the build must not go on.
import { assertSnapshotMatchesConfig, BUILD_TOKEN_ENVIRONMENT_VARIABLE } from '../scripts/release/resolve-site-release.mjs';
import { BUILD_TOKEN } from './generated/release-snapshot.js';
import releaseConfig from './release.config.js';
import { SITE } from './src/data.js';
import {
    DEFAULT_LANGUAGE, LANGUAGES, loadLanguages, translatedRoutes,
} from './src/i18n/index.js';
import { agentSkillFiles } from './src/agent-skills.js';
import { llmsFiles, markdownPages } from './src/llms/index.js';
import { withMovedPages } from './src/moved-pages.js';
import { RELEASE } from './src/release.js';
import { renderSecurityTxt, SECURITY_TXT_PATH, signSecurityTxt } from './src/security-txt.js';
import { SITE_ROUTES } from './src/site-pages.js';

const SERVER_DIR = resolve(import.meta.dirname, 'node_modules/.prerender');
// Vite runs a plugin's closeBundle after each environment's build; the site's files are written once, after the browser's.
const onClient = (environment) => environment.name === 'client';
// The site's pages after the home page, then every language's own (/tr/, /tr/guide/…), which its catalog lists.
async function pageRoutes() {
    await loadLanguages();
    return [...SITE_ROUTES, ...translatedRoutes(SITE_ROUTES)];
}

// Each language's catalog as the browser build wrote it, a chunk of its own (src/i18n/index.js), by language: a page in
// the language preloads it beside the entry.
function languageChunks(output) {
    const chunks = output.filter((chunk) => chunk.type === 'chunk');
    return Object.fromEntries(
        LANGUAGES.filter(({ code }) => code !== DEFAULT_LANGUAGE).map(({ code }) => {
            const chunk = chunks.find(({ facadeModuleId }) => facadeModuleId?.endsWith(`/src/i18n/${code}/index.js`));
            if (!chunk) throw new Error(`The browser build has no chunk of its own for the ${code} catalog, src/i18n/${code}/index.js.`);
            return [code, `/${chunk.fileName}`];
        }),
    );
}

// The sitemap is derived from the same route list the prerenderer walks, so a new guide page
// cannot be prerendered and left out of it. Replaces the hand-written public/sitemap.xml; no
// lastmod, because a hand-maintained date goes stale without anyone noticing.
function sitemap() {
    return {
        name: 'sitemap',
        apply: 'build',
        applyToEnvironment: onClient,
        async closeBundle() {
            const urls = ['/', ...(await pageRoutes())].map((path) => `${SITE}${path}`);
            const xml = [
                '<?xml version="1.0" encoding="UTF-8"?>',
                '<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">',
                ...urls.map((url) => `    <url><loc>${url}</loc></url>`),
                '</urlset>',
                '',
            ].join('\n');
            writeFileSync(resolve(import.meta.dirname, 'dist/sitemap.xml'), xml);
        },
    };
}

// What this build was resolved from, next to the site so the deploy step can refuse a fixture
// build (scripts/release/check-site-snapshot.mjs) and anyone can see which release is live.
function releaseSnapshot() {
    return {
        name: 'release-snapshot',
        apply: 'build',
        applyToEnvironment: onClient,
        closeBundle() {
            const {
                source,
                resolvedAt,
                package: name,
                version,
                channel,
                prerelease,
                distTag,
                gitTag,
                gitCommit,
                publishedAt,
                npmUrl,
                githubReleaseUrl,
                companions,
                history,
            } = RELEASE;
            const summary = {
                source,
                resolvedAt,
                package: name,
                version,
                channel,
                prerelease,
                distTag,
                gitTag,
                gitCommit,
                publishedAt,
                npmUrl,
                githubReleaseUrl,
                companions,
                changelogPages: history.map((entry) => entry.version),
            };
            writeFileSync(resolve(import.meta.dirname, 'dist/release-snapshot.json'), `${JSON.stringify(summary, null, 2)}\n`);
        },
    };
}

// /llms.txt, /llms-full.txt, each language's own (/tr/llms.txt) and a Markdown twin of every page in
// each of its languages (its path plus .md) are real files next
// to the HTML, generated from the same snapshot, catalog and page list, so an agent fetching them never
// gets the HTML fallback. functions/_middleware.js serves a page's twin at the page's address to a
// client asking for Markdown.
function agentFiles() {
    return {
        name: 'llms-files',
        apply: 'build',
        applyToEnvironment: onClient,
        async closeBundle() {
            await loadLanguages();
            const dist = resolve(import.meta.dirname, 'dist');
            for (const { path, markdown } of [...markdownPages(), ...llmsFiles()]) {
                const file = resolve(dist, `.${path}`);
                mkdirSync(dirname(file), { recursive: true });
                writeFileSync(file, markdown);
            }
        },
    };
}

// The rules of the pages that moved (src/moved-pages.js), in every language, added to public/_redirects' copy.
function movedPageRedirects() {
    return {
        name: 'moved-page-redirects',
        apply: 'build',
        applyToEnvironment: onClient,
        closeBundle() {
            const file = resolve(import.meta.dirname, 'dist/_redirects');
            writeFileSync(file, withMovedPages(readFileSync(file, 'utf8')));
        },
    };
}

// Written by the build, not kept in public/, so its Expires moves with every deploy. Signed when the build is given the
// key, which only the deploy job holds; scripts/site/check-security-txt.mjs refuses to deploy the file unsigned.
function securityTxt() {
    return {
        name: 'security-txt',
        apply: 'build',
        applyToEnvironment: onClient,
        async closeBundle() {
            const file = resolve(import.meta.dirname, `dist${SECURITY_TXT_PATH}`);
            const text = renderSecurityTxt(new Date());
            const privateKey = process.env.CROSSBIND_SITE_SECURITY_TXT_KEY;
            const publicKey = readFileSync(resolve(import.meta.dirname, 'public/security-txt-signing-key.txt'), 'utf8');
            mkdirSync(dirname(file), { recursive: true });
            writeFileSync(file, privateKey ? await signSecurityTxt(text, { privateKey, publicKey }) : text);
        },
    };
}

// Written by the build from agents/skills/crossbind and the guide's and the reference's pages, so the skill
// `npx skills add crossbind.dev` installs is the one the deployed commit holds, its references the pages it serves.
function agentSkills() {
    return {
        name: 'agent-skills',
        apply: 'build',
        applyToEnvironment: onClient,
        closeBundle() {
            for (const { path, body } of agentSkillFiles()) {
                const file = resolve(import.meta.dirname, `dist${path}`);
                mkdirSync(dirname(file), { recursive: true });
                writeFileSync(file, body);
            }
        },
    };
}

// Preact via preset-vite: this page has three onClick handlers, so React's runtime was most
// of the bundle. Source keeps importing from 'react'; the preset aliases it to preact/compat.
//
// The build bakes each page's rendered markup into its own index.html, so clients that do not run
// JS - AI crawlers among them - get the whole page instead of an empty root element. The pages
// render from a server build of src/main.jsx, which, unlike the browser bundle, carries none of
// Vite's preload helpers and placeholders that a renderer would have to stub.
//
// A snapshot left behind by an earlier run, or resolved for another channel, must not build or
// serve: the resolver hands a token to the vite process it spawns, so only `pnpm run build`/`dev`
// produce a site that says what npm says. `vite preview` only serves what a build already wrote.
// Dev only: Vite serves public/ by exact path, so /examples/<id>/ (a live demo built into
// public/examples/) would fall through to the SPA index. The static build and Pages serve the
// directory's index.html on their own.
function demoDirectories() {
    return {
        name: 'crossbind-demo-directories',
        configureServer(server) {
            server.middlewares.use((request, _response, next) => {
                const match = /^\/examples\/([^/?]+)\/(\?.*)?$/.exec(request.url ?? '');
                if (match && existsSync(resolve('public', 'examples', match[1], 'index.html'))) {
                    request.url = `/examples/${match[1]}/index.html${match[2] ?? ''}`;
                }
                next();
            });
        },
    };
}

// Vite preview falls back to the home page for /lab even though /lab/index.html exists.
// Hydrating Lab into that markup leaves the home page's layout in place.
function previewRoutes() {
    return {
        name: 'crossbind-preview-routes',
        async configurePreviewServer(server) {
            const routes = new Set(['/', ...await pageRoutes()]);
            server.middlewares.use((request, response, next) => {
                if (request.method !== 'GET' && request.method !== 'HEAD') return next();
                const url = request.url ?? '';
                const [path] = url.split('?', 1);
                if (path.endsWith('/')) return next();
                const route = path.endsWith('/index.html') ? path.slice(0, -'index.html'.length) : `${path}/`;
                if (!routes.has(route)) return next();
                response.writeHead(302, { Location: route + url.slice(path.length) });
                return response.end();
            });
        },
    };
}

async function prerenderSite(builder) {
    const client = await builder.build(builder.environments.client);
    const { output } = await builder.build(builder.environments.ssr);
    const entry = output.find((chunk) => chunk.type === 'chunk' && chunk.isEntry);
    const { prerender } = await import(pathToFileURL(resolve(SERVER_DIR, entry.fileName)).href);
    const routes = await pageRoutes();
    await prerenderPages({ outDir: resolve(import.meta.dirname, 'dist'), routes, prerender, preloads: languageChunks(client.output) });
    builder.config.logger.info(`Prerendered ${routes.length + 1} pages.`);
}

export default defineConfig(({ isPreview }) => {
    if (!isPreview) {
        assertSnapshotMatchesConfig(RELEASE, {
            channel: releaseConfig.channel,
            buildToken: BUILD_TOKEN,
            environmentToken: process.env[BUILD_TOKEN_ENVIRONMENT_VARIABLE],
        });
    }
    return {
        plugins: [
            preact(), sitemap(), releaseSnapshot(), agentFiles(), movedPageRedirects(), securityTxt(), agentSkills(), demoDirectories(), previewRoutes(), sandboxPage(),
        ],
        // @crossbind/learn's components (tooling/learn) import React's names too, which resolve to the site's Preact.
        resolve: { dedupe: ['preact'] },
        build: { outDir: 'dist' },
        environments: {
            // Bundled whole, so React's names and Preact resolve in the server build as in the browser's.
            ssr: { resolve: { noExternal: true }, build: { outDir: SERVER_DIR, copyPublicDir: false, rolldownOptions: { input: 'src/main.jsx' } } },
        },
        builder: { buildApp: prerenderSite },
    };
});
