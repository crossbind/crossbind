# @crossbind/landing

The crossbind.dev site: the landing page, the `/guide/` docs, the `/agent/` setup page, the
`/extensions/` with every library's and every extension's page, `/examples/`, the `/changelog/` and `/packages/` with each package's releases. Plain Vite + React, no
router and no CMS: the landing is one page built from a [Claude Design](https://claude.ai/design)
mock, and every other page is prerendered to its own static HTML file, so links are plain
`<a href>` and the browser does the navigating.

```bash
pnpm --filter @crossbind/landing dev      # http://localhost:5173
pnpm --filter @crossbind/landing build    # → landing/dist
pnpm --filter @crossbind/landing preview
pnpm --filter @crossbind/landing demos    # build the /examples/ live demos and the playground samples
pnpm --filter @crossbind/landing previews # capture the /examples/ app pictures, after demos
pnpm --filter @crossbind/landing check:deploy   # everything deploy does except the upload
pnpm --filter @crossbind/landing deploy   # build, verify the release snapshot and demos, wrangler pages deploy
```

This is separate from `website/`, which is the Docusaurus documentation site and stays as it is.

## Search deployment

The production Pages environment uses the Workers AI binding `AI` to search the private
`crossbind-docs` instance in the default namespace. Keep Search for Agents disabled for
this hostname so the Pages function owns `/.well-known/search`. Local development and
previews work with just the built indexes. Using `wrangler pages dev dist --ai AI` from
this directory sends eligible questions to the real instance and consumes account quota.

The instance uses built-in uploads, hybrid search and text metadata fields `lang` and
`digest`. After publishing, the landing workflow runs `node scripts/site/sync-search.mjs`
from the repository root against the same live build. For a manual deployment, run that
command with `CLOUDFLARE_ACCOUNT_ID` and a `CLOUDFLARE_API_TOKEN` with AI Search Edit.
In the `pages-deploy` environment, set `CLOUDFLARE_AI_SEARCH_TOKEN` if the Pages token
lacks that permission. A failed sync leaves the site online. The next sync retries missing
and changed documents. Removed pages are filtered by the deployed index.

## Release snapshot

The navbar version menu, the `/changelog/` page, the Quick Start install commands and the `/extensions/`
catalog are generated from one verified release snapshot, so they cannot disagree. `dev` and
`build` run `scripts/site/prepare-site.mjs` first, which resolves the release through
`scripts/release/resolve-site-release.mjs`:

1. reads the npm channel from `release.config.js` (`beta` → npm `beta`, `rc` → `next`,
   `stable` → `latest`) and resolves it to one exact `crossbind` version;
2. lists the repository's GitHub Releases, keeps the published `crossbind@*` ones that carry a
   `crossbind-release.json` manifest (the current version must be among them), and for each
   validates the manifest against `releases/crossbind/manifest.schema.json` and checks the
   registry integrity, the tag's commit and the GitHub prerelease flag against it;
3. reads each release note and toolchain digest table at the manifest's commit, checks the
   note's frontmatter and the table's SHA-256, and converts the note into the guide's block model
   (`scripts/release/release-notes-blocks.mjs` - headings, paragraphs, lists, fenced code, pipe
   tables and quotes; images, HTML and other heading levels fail the build);
4. resolves `create-crossbind`, which the Quick Start scaffolds with, through the same dist-tag -
   each package keeps its own version, nothing is copied across;
5. builds the libraries' catalog (`scripts/site/build-ports-catalog.mjs`) from `extensions/libraries.json`,
   every port's `package.json` and `build.mjs`, and what npm serves for each variant on the same
   dist-tag - a variant counts as published only when the registry has it - and the Apps guide's
   list of crossbind's extensions (`scripts/site/build-extensions-catalog.mjs`) from
   `extensions/*/package.json` the same way, and every package the release train publishes
   (`scripts/site/build-packages-catalog.mjs`) with the version npm serves for it on that dist-tag and the releases its
   `<package>@<version>` tags record, each with the commits that changed its folder since the release before, so the
   checkout needs its history (`fetch-depth: 0` in CI) and a version npm serves without its tag stops the build;
6. writes `generated/release-snapshot.js`, `generated/ports-catalog.js`,
   `generated/extensions-catalog.js` and `generated/packages-catalog.js`, which `src/release.js`,
   `src/ports/catalog.js`, `src/guide/pages/apps.js` and `src/pages/packages.js` read, and starts `vite` with a one-off build token
   that `vite.config.js` checks, so a bare `vite build` cannot reuse files left behind by an
   earlier run.

`/changelog/` is one page: the repository's `CHANGELOG.md`, converted section by section, with a
release row (channel, date, npm and GitHub links) under every version the snapshot verified, so
`/changelog/#<version>` links survive the channel moving on. The build refuses a `CHANGELOG.md`
whose generated region is out of date with `releases/crossbind/` (`pnpm changelog` renders it) and
a release note in the tree that differs from the one published. GitHub's generic "latest release" endpoint is never
used, so other release streams in the repository cannot leak in, and nothing falls back: a missing
or inconsistent piece of metadata fails the build. That means a build needs the network, the
`npm` CLI and `gh` with credentials (`gh auth login` on a laptop, `GH_TOKEN` in CI). To inspect
what a channel resolves to without building:

```bash
node scripts/release/resolve-site-release.mjs --channel beta
```

For offline work, point `CROSSBIND_SITE_RELEASE_FIXTURE` at a fixture file:

```bash
CROSSBIND_SITE_RELEASE_FIXTURE=../scripts/release/test/fixtures/site-release/beta.json \
    pnpm --filter @crossbind/landing dev
```

A fixture build is marked `source: "fixture"` in `dist/release-snapshot.json`, and `deploy` refuses
it (`scripts/release/check-site-snapshot.mjs`), so it cannot reach crossbind.dev by accident. The
release-infrastructure CI job builds the site from that fixture and checks that the gate refuses it.

The site does not redeploy itself. After an npm release train has published `crossbind`, run
`pnpm --filter @crossbind/landing deploy` once; the build resolves the new version. To move the
site from beta to stable, change `channel` in `release.config.js` and deploy - that is the only
switch, and it is deliberately not automatic.

## Layout

| Path | What lives there |
| --- | --- |
| `release.config.js` | The npm channel the site is built from |
| `src/release.js` | The verified release snapshot every version-dependent surface reads |
| `src/data.js` | Every piece of copy, every figure, every outbound URL |
| `src/site-pages.js` | Every page of the site in one list: routing, prerender, sitemap, llms.txt and search derive from it |
| `src/pages/` | `/agent/` as a page object rendered in the guide shell; `/examples/` as a page object plus its own `ExamplesPage.jsx`: every library app with its captured picture, then every create-crossbind template's command, and each app's own page at `/examples/<id>/` in `ExamplePage.jsx`; `/extensions/` as `extensions.js` plus `ExtensionsPage.jsx`: crossbind's libraries and extensions under the four groups of `src/extensions/categories.js`, each row opening its page; `/privacy/` and `/license/` as page objects in `DocumentPage.jsx`'s single column, the license text being the repository's `LICENSE`, which `prepare-site.mjs` writes to `generated/license.js`; `/packages/` as `packages.js` plus `PackagesPage.jsx`: every package the release train publishes, grouped by its folder, with the version npm serves on the dist-tag and a library's packages folded under its name, reached from the version menu; and each published package's releases at `/packages/<name>/` in `PackagePage.jsx`, a library's packages sharing one page |
| `src/demos.js` | The live demos manifest (`generated/example-demos.js`), keyed by example id |
| `src/playground/`, `src/tutorial/` | `/playground/` and `/tutorial/`: the site's pages, its session with the playground service and its sign-in, around [`@crossbind/learn`](../tooling/learn/README.md), which holds the samples, the lessons, the runner, the editor and the sandbox page the site serves at `/playground/sandbox.html` |
| `src/ports/` | each library's `/extensions/<name>/` from the generated catalog (`PortPage.jsx`), and the rows `/extensions/` and `/packages/` share (`LibrariesPage.jsx`) |
| `src/changelog/` | `/changelog/`: the page object built from `generated/changelog.js`, its own `ChangelogPage.jsx` with a version rail, the anchor helper and the release row; reached from the navbar's version menu, not the docs sidebar |
| `src/compare/` | `/compare/` and a page for each tool in it: every tool's facts once in `tools.js`, the code both sides show in `greet.js` and `screen.js`, and the numbers read from [`benchmarks/compare/results/`](../benchmarks/compare/README.md), so a page never holds a measured number of its own; `test/compare.test.mjs` holds the pages to both |
| `src/why.js` | The "why" bullets and the limits the introduction lists |
| `src/llms/` | Renders `/llms.txt` and `/llms-full.txt` in every language (`/tr/llms.txt`), and the Markdown twin of every page in each language it is translated into (its address plus `.md`: `/guide/x.md`, `/tr/guide/x.md`; a home page's is its language's `llms.txt`, at `/index.md` and `/tr.md`; the reference documents under `/api/`, in English) at build time from the snapshot, the catalog, the page list and the language catalogs; `pnpm test` covers the block renderer, the link rewriting and the translated twins |
| `functions/_middleware.js` | A Pages Function: a request asking for Markdown (`Accept: text/markdown`, at least as high as `text/html`) gets the page's twin at the page's own address, else the page, and either answer varies by `Accept`; `public/_routes.json` keeps the fingerprinted `/assets/*` out of it, and `next()` is Pages' static server, so `_redirects` and `_headers` hold; `test/agent-markdown.test.mjs` covers it |
| `src/security-txt.js` | Renders `/.well-known/security.txt` (RFC 9116) at build time: `SECURITY.md`'s two private ways in its order, the policy, and an `Expires` 180 days after the day of the build, so every deploy renews it and a site left undeployed lets it lapse. Signed (an OpenPGP cleartext signature) when the build is given the key in `CROSSBIND_SITE_SECURITY_TXT_KEY`, which only the deploy job holds (the `pages-deploy` secret `SECURITY_TXT_SIGNING_KEY`), and checked against `public/security-txt-signing-key.txt` as it is signed; `deploy` refuses it unsigned (`scripts/site/check-security-txt.mjs`). `test/security-txt.test.mjs` holds its text and signature, and `scripts/site/check-site-links.mjs` that the build has it |
| `src/agent-skills.js` | Writes `/.well-known/agent-skills/index.json` and `crossbind.tar.gz` at build time (the Agent Skills Discovery RFC, v0.2.0): the repository's skill, `agents/skills/crossbind`, as an archive with no times in it, so its digest moves only with the skill. `npx skills add crossbind.dev` installs it, and the home page's `Link` header in `public/_headers` points at the index |
| `public/_redirects` | 301s for the retired Docusaurus routes, and 302s from `/login` and `/device` to crossbind cloud's account page and device page; checked by `scripts/site/check-site-links.mjs` |
| `public/open/` | `/open/`, which a preview's QR code opens (`crossbind.dev/open/?s=<session>`): a page apart from the site's, never indexed, whose script hands the session to the crossbind app as `dev.crossbind.lab://open?s=<session>`, the app's own scheme, and asks nothing of any server, under the policy `public/_headers` gives `/open/*`; on an iPhone without the app, Safari's banner leads to it on the App Store (`apple-itunes-app`, its app id alone); `test/open.test.mjs` holds the three |
| `public/.well-known/apple-app-site-association` | What Apple's platforms read to open crossbind.dev's links in an app: the crossbind app, by its Team ID and its one bundle id on iOS and macOS (`7ZZLDWBUVT.dev.crossbind.lab`), for `/open/` alone, so that a preview's link opens the app in place of the page once it is installed; served as JSON by its rule in `public/_headers`, with no redirect, as Apple asks; `test/open.test.mjs` holds the three, and `scripts/site/check-site-links.mjs` that the build has it |
| `public/.well-known/assetlinks.json` | What Android reads to open crossbind.dev's links in an app: the crossbind app (`dev.crossbind.lab`), by every certificate that signs it, each as Play Console writes it: Play App Signing's three, for the app as Play hands it out (a classical key on Android 16 and lower; a classical and a post-quantum key on Android 17 and higher), and the upload key's, for a build installed by cable; served as JSON by its rule in `public/_headers`, with no redirect, as Android asks; `test/open.test.mjs` holds the three, and `scripts/site/check-site-links.mjs` that the build has it |
| `public/security-txt-signing-key.txt` | The public half of the key that signs `/.well-known/security.txt`: Ed25519, signing alone, with no subkey a report could be encrypted to; `SECURITY.md` gives its fingerprint. To replace it, make a key in an empty `GNUPGHOME` with `gpg --quick-gen-key 'crossbind security.txt <security@crossbind.dev>' ed25519 sign never`, put `gpg --armor --export` here and its fingerprint in `SECURITY.md`, and `gpg --armor --export-secret-keys` in the secret |
| `src/theme.js` | Palettes, the light/dark token tables, and the custom properties made of them |
| `src/useTheme.js` | The persisted theme hook |
| `src/components/` | `Nav` with its `DocsMenu`, the Extensions and Playground links and its `VersionMenu` (the version, with the changelog, all packages, the migration guide and the v1 docs), and the shared `ui.jsx` primitives |
| `src/sections/` | One file per band of the page, composed in `src/App.jsx` |
| `src/guide/pages/` | One file per guide page — content as data, no markup |
| `src/guide/nav.js` | The order everything derives from: sidebar, prev/next, routes |
| `src/guide/` | `Guide.jsx` (the doc shell), `Article.jsx` (block renderer), ⌘K `Search.jsx` |

Components take a resolved `tokens` object and style themselves from it, so light and dark come
from one source. Each colour in it is a custom property (`var(--theme-text)`), whose two values
`vite.config.js` writes in every page's head from the tables, as a page is prerendered once for both
themes. The theme lives in `localStorage` under `crossbind.landing.theme`; the script in `index.html`
puts it on `<html data-theme>` before the first paint. Anything else that differs by theme is a token
too, or marked `light-only` and `dark-only`: chosen in a component, it would be drawn light and
change once the page's script runs.

## Guide

The structure is lifted from [gdal3.js](https://gdal3.js.org/docs/)'s docs: a grouped sidebar, the
article, and an "on this page" rail, with filename-barred code blocks and prev/next at the foot.
A page names itself once, in its title: no eyebrow above it repeats the title or the section. What differs is the plumbing — pages are data rather than HTML files, and
they render through the landing's own tokens, so the theme toggle keeps working.

`/examples/` is derived, so it does not go stale: every library app in `src/apps/appList.js` whose library's
module is built into the site, grouped by the catalog's categories and shown by a picture of it at work, then a
command for every template in create-crossbind's `tooling/create-app/src/manifest.json`.
Each app runs on a page of its own, `/examples/<id>/`, which its library's page links by the same picture.
After a build,
`node scripts/site/check-site-links.mjs` verifies every internal link and anchor, the redirect
targets and the required routes; CI runs it on the fixture build.

## Live demos

The web templates and the library apps run on the site. `pnpm --filter @crossbind/landing demos`
(`scripts/site/build-example-demos.mjs`) scaffolds each web template with `npm create crossbind`
on the site's channel, installs it from the registry, builds it and copies the output to
`public/examples/<id>/`, rewritten to load from that subpath, then opens every one in Chromium and
checks the on-screen C++ result before writing `public/examples/demos.json`. Both are gitignored.
`prepare-site.mjs` turns the manifest into `generated/example-demos.js`; a page shows only the demos
that are present, so a fixture or CI build has no "See it run" links and no library apps.
Add `-- --only web-vanilla,web-react-rspack` to rebuild some of them.
The playground's samples (`sample-<name>`) are built from this repository instead: its crossbind, with
the playground compiler's template and packages, so an unedited sample runs the module a compile would make.
In `dev`, a small middleware in `vite.config.js` maps `/examples/<id>/` to that directory's
`index.html`, which Vite's public-file serving does not do by itself; the static build needs nothing.

The deploy gate reads `dist/examples/demos.json` and refuses to deploy unless every demo is present,
every example was built with the crossbind version the site resolved and every playground sample
from the sources now in the tree. Run `demos` once per release, before
`deploy`; needs Docker and the Playwright browsers from `e2e/web-vite`. A demo whose `demo.json` record
shows that nothing it is built from changed is kept as it is; delete its directory to build it again.

The pictures on `/examples/` come from the apps themselves. `pnpm --filter @crossbind/landing previews`
(`scripts/site/capture-app-previews.mjs`) starts the dev server, presses every library app's run button
on its own page, in the light and the dark theme, and writes the output as
`public/examples/apps/<id>-<theme>.webp` (gitignored). The apps load the modules `demos` builds, so run
it after `demos`; add `-- --only <app ids>` to recapture some. A full run is skipped while every picture
is there and `apps/previews.json` names what they were taken from. The deploy gate refuses a site without a
picture of every app; a build without them shows empty frames.

Adding a page is three steps:

1. Write `src/guide/pages/<slug>.js`, exporting `{ slug, title, description, lede, blocks }`.
2. Import it in `src/guide/nav.js` and drop it into the section you want it in.
3. Translate it into every language (see Languages below). The sidebar, reading order, search index,
   prerendered routes and `dist/sitemap.xml` all derive from that array.

Blocks are plain objects: `p`, `h2` (needs an `id`, which is what the page toc lists), `h3`, `ul`,
`ol`, `code` (`{ file, code }`), `callout` (`{ tone: 'note' | 'warn', title, text }`), `table`
(`{ head, rows }`), `tabs` and `details`. Anywhere prose is accepted, three inline tokens work:
`` `code` ``, `**bold**` and `[label](/guide/x/)`.

Search is derived from those same objects at load — no crawler, no index to download, no build
step. `src/main.jsx` writes each route's `<title>`, description and canonical during prerender;
`index.html` carries only the tags that are identical on every page.

## Languages

English pages sit at the root and each other language's under `/<code>/`, as `/tr/` for Turkish:
`src/i18n/index.js` lists the languages, and `src/i18n/<code>/` holds a language's catalogs, its words
keyed by the English. A language is on the site whole or not at all: `test/i18n.test.mjs` fails on a
string a page shows with no translation, and `test/changelog.test.mjs` on a changelog section with no
current translation. `node scripts/site/i18n.mjs status <code>` lists what a language lacks;
[`docs/playbooks/adding-a-site-language.md`](../docs/playbooks/adding-a-site-language.md) adds a language
or brings one up to date.

## Before this goes public

`src/data.js` opens with two markers.

`TODO(rename)` — the page is written for the **crossbind** name shipping as stable 2.0. `@crossbind/*`
ships on the npm `beta` tag today, which is why every install command carries the channel suffix
from the release snapshot; a bare `npm create crossbind` is only right once a stable train has moved
`latest`. `REPO_URL` deliberately still points at
`crossbind/crossbind` so the GitHub link works.
The code samples keep today's public API names (`initNative`, `crossbind.config.js`) so the landing
matches the implementation. Agent guidance is distributed as the portable skill under `agents/`.

`TODO(content)` — the per-runtime timings, the init times, the "42 prebuilt libraries" count, the
community counters came from the mock and are not corroborated in this repo. The
headline benchmark is fine: 6.75×, 0.872s and 5.886s are the project's own published figures, taken
from `website/src/pages/index.js`.

## Design source

Mock: `crossbind new design` (Claude Design project `53feab0c-a74e-41a6-8ffe-3dfed8b6d52e`), file
`index.html`. Two things in the mock deliberately did not ship: the tweaks panel, which is the
design tool's own host protocol, and the two alternate hero variants it switched between. The
mock's defaults — the code hero, the verdant palette, dark theme — are what this implements. The
fixed desktop grids became responsive, and code blocks scroll inside their own frame rather than
widening the page.
