// All landing copy lives here so wording and figures change in one place.
//
// TODO(rename): the project is moving from crossbind to crossbind, shipping as stable 2.0.
// @crossbind/* ships on the npm `beta` tag, which is the channel the site is built from
// (release.config.js); every install command carries that suffix until a stable train moves
// `latest`. DOCS_HOST and REPO_URL deliberately still point at crossbind so the links keep working. `crossbind.config.js` remains the public
// build-time config name. The boot call is the brand-neutral `initNative`, exported by every
// generated module.
//
// Content note (15 Aug 2026): every figure below is now measured or counted from this repo -
// 16 library recipes, 68 wasi commands, 30 build targets, 17 override points, one portable
// agent skill, 12 templates, the pinned upstream versions in SHOWCASE, live GitHub counters, and
// the real release notes. The performance section is gone entirely - see the note below
// RUNTIMES for the measurements that retired it.

import { DEFAULT_LANGUAGE, fill, msg } from './i18n/index.js';
import { PORTS } from './ports/catalog.js';
import { RELEASE } from './release.js';

export const BRAND = 'crossbind';

export const SITE = 'https://crossbind.dev';
export const MCP_URL = 'https://mcp.crossbind.dev/mcp';

// The landing page's own title and description. index.html carries the same title as the
// dev-server fallback; the build's prerender step writes these into every page's <head>
// (see main.jsx), so keep the two titles in step.
export const SITE_TITLE = `${BRAND} · The cross-platform toolchain for JavaScript`;
// The line break marks the accent in the hero and the second line of the share image.
export const HERO_HEADLINE = msg('The cross-platform\ntoolchain for JavaScript');
export const HERO_LEDE = msg('Build and ship across web, mobile, desktop, server and CLI from one codebase.');
export const OG_SUMMARY = msg('Build and ship across platforms from one codebase.');
// Keep each label with its icon in the hero and the localized share images.
export const HERO_CLAIMS = Object.freeze([
    { label: msg('Keep your stack'), path: 'm2 7 10-5 10 5-10 5zM2 12l10 5 10-5M2 17l10 5 10-5' },
    { label: msg('Zero-binding C++ & Rust'), path: 'm7 6-5 6 5 6M17 6l5 6-5 6M14 3l-4 18' },
    {
        label: msg('Publish to stores'),
        path: 'M6 6.5h12a2.5 2.5 0 0 1 2.5 2.5l1 10a2.5 2.5 0 0 1-2.5 2.5H5A2.5 2.5 0 0 1 2.5 19l1-10A2.5 2.5 0 0 1 6 6.5ZM8 6.5V6a4 4 0 0 1 8 0v.5M12 18v-8m-3.5 3.5L12 10l3.5 3.5',
    },
]);
// Search results can omit the image, so include native support in the summary.
export const SITE_DESCRIPTION = msg(
    'Build and ship across web, mobile, desktop, server and CLI from one codebase. Use C++ and Rust without writing bindings.',
);
export const OG_IMAGE_ALT = `${BRAND}: The cross-platform toolchain for JavaScript`;
// The share image a language's pages show: og.png at the root, and each other language's own under its path, in its
// words, drawn by scripts/site/render-share-image.mjs, 1200 by 630 as index.html states.
export const ogImagePath = (lang) => (lang === DEFAULT_LANGUAGE ? '/og.png' : `/${lang}/og.png`);

// Every reference page lives on this site now; the old Docusaurus site is gone and its URLs are
// 301s in public/_redirects. Nothing here may point at a /docs/ path.
export const REPO_URL = 'https://github.com/crossbind/crossbind';
export const DISCUSSIONS_URL = `${REPO_URL}/discussions`;
export const AUTHOR_URL = 'https://github.com/bugra9';
export const PRIVACY_EMAIL = 'privacy@crossbind.dev';
export const SUPPORT_EMAIL = 'support@crossbind.dev';
export const SECURITY_EMAIL = 'security@crossbind.dev';
export const ISSUES_URL = `${REPO_URL}/issues`;
// GitHub's private vulnerability report, which the repository keeps on, and the policy SECURITY.md is shown as.
export const REPORT_VULNERABILITY_URL = `${REPO_URL}/security/advisories/new`;
export const SECURITY_POLICY_URL = `${REPO_URL}/security/policy`;
export const AGENT_URL = '/agent/';
export const EXTENSIONS_URL = '/extensions/';
// The Libraries heading of /extensions/, and each library's page under it.
export const LIBRARIES_URL = `${EXTENSIONS_URL}#libraries`;
export const libraryHref = (family) => `${EXTENSIONS_URL}${family}/`;
export const INTEGRATIONS_URL = '/guide/integrations/';
export const PACKAGES_URL = '/packages/';
export const EXAMPLES_URL = '/examples/';
export const PLAYGROUND_URL = '/playground/';
export const TUTORIAL_URL = '/tutorial/';
// The frozen cpp.js 1.x documentation (branch archive/v1-docs), linked from the version menu and
// the migration guide.
export const V1_DOCS_URL = 'https://v1.crossbind.dev';
// The `@beta` / `@next` suffix follows the resolved release channel, so a beta-era visitor never
// installs whatever `latest` happens to point at. Stable drops the suffix.
const createCommand = (manager) => `${manager} create crossbind${RELEASE.distTagSuffix}`;
export const CREATE_COMMAND = createCommand('npm');
// Each one was run against the published beta; add a manager only after doing the same.
export const CREATE_COMMANDS = ['npm', 'pnpm', 'yarn', 'bun'].map((manager) => ({ id: manager, label: manager, command: createCommand(manager) }));
// The hero's terminal: one command for each kind of project, as typed in it. The guide and the reference document both.
export const HERO_TERMINAL = Object.freeze([
    { comment: 'For library projects', command: 'npx crossbind build' },
    { comment: 'For app projects', command: 'npx crossbind upload app-store' },
]);
export const installCommand = (packageName) => `npm install -D ${packageName}${RELEASE.distTagSuffix}`;

// The Skills CLI finds the skill through the site's /.well-known/agent-skills/index.json (src/agent-skills.js), so the
// command names the site's host. Dropping --global installs into the current project only.
export const SKILL_COMMAND = `npx skills add ${new URL(SITE).host} --global --yes`;

// The localized line points to the same release-specific instructions in every language.
export const AGENT_PROMPT_PATH = '/setup.md';
export const SETUP_LINE_TEMPLATE = msg('Read and follow {url}');
export const SETUP_LINE_VALUES = Object.freeze({ url: `${SITE}${AGENT_PROMPT_PATH}` });
export const SETUP_LINE = fill(SETUP_LINE_TEMPLATE, SETUP_LINE_VALUES);
export const AGENT_PROMPT = `# Set up crossbind

Reply in the user's language. Ask only for information you cannot infer from the request or workspace.

## 1. Find the setup guidance

Use the crossbind skill if already available. Otherwise ask for permission before installing it globally with:

\`\`\`shell
${SKILL_COMMAND}
\`\`\`

If the user declines or the skill is unavailable, continue with the relevant documentation linked from ${SITE}/llms.txt.

## 2. Inspect the workspace

Read project instructions, manifests, lockfiles and configuration. Identify the package manager, framework, build tools, target runtimes, native sources and existing crossbind setup. In a monorepo, confirm the target package if ambiguous.

## 3. Confirm the goal

For an existing project, describe the proposed integration and confirm it with the user before editing unless already authorized. For a new project, ask what to build and where. Clarify the desired platforms and whether native code or libraries are needed. Never overwrite unrelated files.

## 4. Set up the project

For a new project, scaffold with \`${CREATE_COMMAND}\` or its package manager equivalent in the chosen location. For an existing project, integrate in place without scaffolding over it.

Follow the documentation for the selected targets. Install compatible packages and platform variants.${RELEASE.distTagSuffix ? ` Install every crossbind package, libraries included, from the npm \`${RELEASE.distTag}\` tag.` : ''} Configure the build tool, crossbind configuration and runtime initialization as needed. Reuse existing configuration and code. Add native code only when requested.

## 5. Verify and report

Run the relevant build and check the requested behavior. If native integration was requested, verify at least one JavaScript-to-native call. Do not publish or upload without explicit permission.

Tell the user what you installed and changed, the commands you ran and their results, and anything you could not verify. Include the Wasm artifact size when one is produced. If you installed the skill, say that a new session may be needed before it loads.
`;

// The band under the hero: a drawing per kind of host (components/PlatformScene.jsx) with the
// products named in text. Apple's and Microsoft's terms forbid their logos without a license but
// allow their product names for stating compatibility. `detail` (the tooltip and the llms.txt line)
// is what each target is built as, per the guide's Node.js, Executables and How it works
// pages. `via`, a second line, names how an app ships there.
export const RUNTIMES = [
    { id: 'browsers', scene: 'browser', title: msg('Browsers'), names: 'Chrome, Firefox, Safari', detail: 'WebAssembly' },
    {
        id: 'mobile',
        scene: 'phone',
        title: msg('Mobile'),
        names: 'iOS, Android',
        via: msg('crossbind apps · React Native'),
        detail: msg('A crossbind app, or native code over JSI in React Native'),
    },
    { id: 'server', scene: 'cloud', title: msg('Server & Edge'), names: 'Node.js, Cloudflare Workers', detail: msg('WebAssembly, or a Node-API addon in Node.js') },
    {
        id: 'desktop',
        scene: 'laptop',
        title: msg('Desktop'),
        names: 'macOS, Linux, Windows',
        via: msg('crossbind apps · Electron'),
        detail: msg('A crossbind app, a Node-API addon in Electron, or an executable or a library for macOS, Linux and Windows'),
    },
    { id: 'wasi', scene: 'terminal', title: 'WASI', names: 'wasmtime 47+', detail: msg('A command or a library for WASI 0.3') },
];

// The extension map under the hero: crossbind in the middle, and around it the extensions that bring code in and those
// that take an app out, each as a project's config calls it. A preset lights what its name says and nothing else: the
// code it names on the left, the build tool every JavaScript project has and where it names on the right. An extension
// another brings along (cpp under sqlite3, rust under cargo) stays unlit, as the project does not list it.
// A row links to the page that explains it: `guide` or `reference` (+ `anchor`), a slug the nav turns into the href, or
// `href`.
export const EXTENSION_MAP = {
    title: msg('Everything is an extension'),
    lede: msg('One open contract for languages, libraries, build tools, platforms and app stores.'),
    sources: {
        label: msg('BRINGS CODE IN'),
        rows: [
            { id: 'cpp', chip: 'cpp()', title: 'C++', note: msg('Your headers'), guide: 'cpp' },
            { id: 'rust', chip: 'rust()', title: 'Rust', note: msg('Your .rs files'), guide: 'rust' },
            { id: 'libraries', chip: 'sqlite3()', title: msg('crossbind libraries'), note: msg('{count} prebuilt libraries'), values: { count: PORTS.length }, href: LIBRARIES_URL },
            { id: 'cargo', chip: 'cargo', title: 'crates.io', note: msg('Rust crates'), guide: 'crates-io' },
            { id: 'conan', chip: 'conan', title: 'ConanCenter', note: msg('C and C++ packages'), guide: 'conan' },
        ],
    },
    core: {
        rows: [
            { title: msg('One contract'), note: msg('Every extension is written against it'), reference: 'extension-api/descriptor' },
            { title: msg('Bindings and TypeScript types'), note: msg('Generated from your imports'), guide: 'how-it-works', anchor: 'pipeline' },
            { title: msg('The dependency graph'), note: msg('Resolved, prebuilt first'), reference: 'config/crossbind-config', anchor: 'identity' },
            { title: msg('Every target'), note: msg('WebAssembly, Node-API, WASI and native'), guide: 'how-it-works', anchor: 'targets' },
            { title: msg('Toolchains'), note: msg('Pinned Docker images; Xcode for Apple'), guide: 'how-it-works', anchor: 'toolchain' },
            { title: msg('Runners'), note: msg('Local, remote or crossbind cloud'), guide: 'remote-builds' },
        ],
    },
    outputs: {
        label: msg('TAKES IT OUT'),
        rows: [
            { id: 'tools', chip: 'vite', title: msg('Build tool'), note: 'Vite, webpack, Next.js, Metro…', guide: 'integrations' },
            { id: 'react-native', chip: 'react-native', title: 'React Native', note: msg('iOS and Android, over JSI'), guide: 'react-native' },
            { id: 'app', chip: 'app()', title: msg('Apps'), note: msg('Desktop and mobile'), guide: 'apps' },
            { id: 'installers', chip: 'dmg', title: msg('Installers'), note: 'dmg, msix, nsis, deb, zip', guide: 'installers' },
            { id: 'stores', chip: 'app-store', title: msg('Stores and updates'), note: 'App Store, Google Play…', href: `${EXTENSIONS_URL}#shipping` },
        ],
    },
    // `chips` names the extension a row stands for in a preset where that is not the row's own.
    presets: [
        { id: 'stores', label: msg('Your app on the App Store'), sources: [], outputs: ['tools', 'app', 'stores'] },
        { id: 'cpp-web', label: msg('Your C++ in a web app'), sources: ['cpp'], outputs: ['tools'] },
        { id: 'rust-react-native', label: msg('Your Rust in a React Native app'), sources: ['rust'], outputs: ['tools', 'react-native'], chips: { tools: 'metro' } },
        { id: 'sqlite-desktop', label: msg('SQLite in a desktop app'), sources: ['libraries'], outputs: ['tools', 'app'] },
    ],
};

// No performance section: re-running the docs' 1100×1100 matrix benchmark here (Chrome 141
// and Node 24, Apple Silicon, 15 Aug 2026) gave 2.59s / 2.51s for wasm against 2.06s / 1.92s
// for the same algorithm in plain JavaScript, so the previously published 6.75× no longer
// reproduces. A hand-written loop is where JIT JavaScript is strongest; the page sells the
// libraries you would otherwise have to rewrite instead of a speed claim it cannot back.

// Every port of the catalog, the most reached-for first, a port this list does not name after them. Name, summary,
// category and the pinned upstream version all come from the generated ports catalog (extensions/libraries.json and each
// recipe's nativeVersion), whose summaries every language translates for the library pages, so a new port joins the
// grid with nothing to write here.
const SHOWCASE_ORDER = [
    'gdal', 'openssl', 'sqlite3', 'proj', 'geos', 'tiff', 'webp', 'spatialite',
    'curl', 'arrow', 'hdf5', 'zlib', 'zstd', 'jpegturbo', 'expat', 'iconv', 'geotiff', 'lerc',
];
const showcaseRank = (family) => {
    const rank = SHOWCASE_ORDER.indexOf(family);
    return rank === -1 ? SHOWCASE_ORDER.length : rank;
};
export const SHOWCASE = [...PORTS]
    .sort((left, right) => showcaseRank(left.family) - showcaseRank(right.family))
    .map((port) => ({
        family: port.family, name: port.name, desc: port.summary, tag: `${port.category} · ${port.nativeVersion}`, href: libraryHref(port.family),
    }));

export const SHOWCASE_COUNT = String(PORTS.length);
