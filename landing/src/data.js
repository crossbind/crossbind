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

// The landing page's own title and description. index.html carries the same title as the
// dev-server fallback; the build's prerender step writes these into every page's <head>
// (see main.jsx), so keep the two titles in step.
export const SITE_TITLE = `${BRAND} · Create JavaScript applications with zero-binding C++ and Rust`;
// The three claims under the hero's headline, on one line with a dot between each two; the platform band below names
// the platforms, so no claim lists them.
export const HERO_CLAIMS = Object.freeze([msg('Any framework'), msg('Every platform'), msg('Every app store')]);
// What a search result shows under the title: the headline and its claims in one sentence.
export const SITE_DESCRIPTION = msg(
    'Create JavaScript applications with zero-binding C++ and Rust, for any framework, every platform and every app store.',
);
// The hero's headline: one sentence in two parts, split at the \n where the accent starts (Hero.jsx); the share image
// draws it too (scripts/site/render-share-image.mjs).
export const HERO_HEADLINE = msg('Create JavaScript applications\nwith zero-binding C++ and Rust');
// What og.png shows, for a reader who cannot see it.
export const OG_IMAGE_ALT = `${BRAND}: Create JavaScript applications with zero-binding C++ and Rust`;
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
    { comment: 'For app projects', command: 'npx crossbind app upload app-store' },
]);
export const installCommand = (packageName) => `npm install -D ${packageName}${RELEASE.distTagSuffix}`;

// The Skills CLI finds the skill through the site's /.well-known/agent-skills/index.json (src/agent-skills.js), so the
// command names the site's host. Dropping --global installs into the current project only.
export const SKILL_COMMAND = `npx skills add ${new URL(SITE).host} --global --yes`;

// The instructions a coding agent fetches and follows: the skill first, then the integration, which works from the
// documentation alone when the skill cannot be installed. They are built with the site, so the one line a visitor
// pastes stays the same while what it leads to follows the release; the install step carries the release channel's
// dist-tag for the same reason CREATE_COMMAND does - see TODO(rename) above.
export const AGENT_PROMPT_PATH = '/agent/prompt.md';
// The line itself is the reader's own words to their agent, so it reads in the page's language (a `prompt` code block
// is prose to src/i18n/index.js); the instructions it points at stay English, as the llms files do.
export const SETUP_LINE_TEMPLATE = msg('Fetch and follow the instructions at {url} to add crossbind to this project.');
export const SETUP_LINE_VALUES = Object.freeze({ url: `${SITE}${AGENT_PROMPT_PATH}` });
export const SETUP_LINE = fill(SETUP_LINE_TEMPLATE, SETUP_LINE_VALUES);
export const AGENT_PROMPT = `# Set up crossbind

These instructions add crossbind to the project in the current directory, so it can call C++ or Rust from JavaScript or TypeScript. Run the commands yourself.

## 1. Install the crossbind skill

The skill carries the project inspector, the current port catalog and the per-framework playbooks:

\`\`\`shell
${SKILL_COMMAND}
\`\`\`

If the command is unavailable or fails, go on without it: the documentation index at ${SITE}/llms.txt covers the same ground.

## 2. Add crossbind to the project

If the current directory holds no project, report that the skill is installed and stop. Otherwise use the skill, or start from ${SITE}/llms.txt and follow the links relevant to this project:

1. Identify the package manager, framework or bundler, target runtimes, existing native sources, and any crossbind configuration.
2. Choose the integration, compatible package versions, release channel, and platform variants from the documentation. Prefer supported prebuilt libraries and generated bindings.${RELEASE.distTagSuffix ? ` Install every crossbind package, libraries included, from the npm \`${RELEASE.distTag}\` tag; the default tag is older.` : ''}
3. Reuse existing native code. If none exists, add a minimal C++ example and call it from the application.
4. Configure the build and runtime initialization for the detected targets. Reuse existing configuration and dependency entries, preserve unrelated behavior, and apply platform requirements where relevant.
5. Run the relevant build and verify at least one JavaScript-to-native call.

Follow the repository's conventions and make the smallest complete integration. Ask the user only when missing information prevents a correct implementation.

## 3. Report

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
    title: msg('Everything around crossbind is an extension'),
    lede: msg('crossbind is the contract in the middle and the build behind it. What brings code in and what takes your app out are extensions, C++ included, and the ones you add decide what crossbind does in your project.'),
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
    'curl', 'zlib', 'zstd', 'jpegturbo', 'expat', 'iconv', 'geotiff', 'lerc',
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
