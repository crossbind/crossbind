import communityCatalog from '../../generated/community-catalog.js';
import extensionPages from '../../generated/extension-pages.js';
import packagesCatalog from '../../generated/packages-catalog.js';
import { EXTENSIONS_URL } from '../data.js';
import { CATEGORY_GROUPS, OTHER } from '../extensions/categories.js';
import { mobileSummaries } from '../extensions/mobile.js';
import { guideHref } from '../guide/nav.js';
import { fill, msg } from '../i18n/index.js';
import { LIBRARIES_INTRO, LIBRARY_ROWS, WASI_TOOLS_BLOCKS } from '../ports/pages.js';
import { RELEASE } from '../release.js';

// /extensions/: crossbind's libraries and extensions, under the groups and their categories of
// extensions/categories.js, each row opening its page: a library's at /extensions/<family>/ (ports/pages.js), an
// extension's its README (scripts/site/build-extension-pages.mjs), whose package.json names its category. Only an
// extension's one-line summary is written here: the test checks that every package of the repository has a row and a
// page. ExtensionsPage.jsx and ExtensionPage.jsx lay them out; the blocks below are what search and llms.txt read. How to
// use or write one is the guide's.

const NPM_KEYWORD_URL = 'https://www.npmjs.com/search?q=keywords%3Acrossbind-extension';
const GUIDE_URL = guideHref('using-extensions');

const extensionNamed = new Map(extensionPages.map((extension) => [extension.name, extension]));
const servedVersion = (name) => packagesCatalog.packages.find((entry) => entry.name === name)?.version ?? null;

// A row's summary is its package's description; one that is not the host's says how it is added. What it is, where it
// works and who brings it are its extension's (scripts/site/build-extension-pages.mjs); its version is the one npm
// serves on the site's tag, and only one npm serves has a line that adds it.
const row = (name, summary, { isAdded = false } = {}) => {
    const extension = extensionNamed.get(name);
    const version = servedVersion(extension.package);
    return {
        kind: 'extension',
        role: extension.role,
        id: name,
        category: extension.category,
        keywords: extension.keywords,
        name,
        package: extension.package,
        summary,
        shown: isAdded ? fill('{summary}. Add it with `crossbind add`', { summary }, ['summary']) : summary,
        isAdded,
        version,
        license: extension.license,
        platforms: extension.platforms,
        install: isAdded && version ? `npx crossbind add ${extension.package}${RELEASE.distTagSuffix}` : null,
        includedBy: extension.includedBy,
        href: `${EXTENSIONS_URL}${name}/`,
    };
};

// In the order each category lists them.
export const EXTENSION_ROWS = [
    row('app-store', 'Uploads an iOS or a macOS app to App Store Connect, for TestFlight and App Review', { isAdded: true }),
    row('google-play', 'Sends an Android bundle to a Google Play track, as a draft or a staged rollout', { isAdded: true }),
    row('microsoft-store', "Sends a Windows app's MSIX packages and listing to the Microsoft Store through Partner Center's submission API", { isAdded: true }),
    row('github', "Puts a desktop app's installers and update on a GitHub release", { isAdded: true }),
    row('dmg', 'A macOS disk image, which is also what Apple notarizes'),
    row('nsis', 'A Windows setup program, which a Windows app updates itself from'),
    row('deb', 'A Debian package for Linux, whose dependencies bring WebKitGTK'),
    row('tar-gz', 'A Linux archive, which a Linux app updates itself from'),
    row('zip', 'A Windows zip, for those who take no setup program'),
    row('msix', "A Windows app's MSIX package, for the Microsoft Store or handed out signed"),
    row('meta-horizon-store', 'Sends an Android app to the Meta Horizon Store, to testers first and then to everyone', { isAdded: true }),
    row('snap-store', "Sends a Linux app's snaps to the Snap Store, to testers first and then to everyone", { isAdded: true }),
    row('snap', "A Linux app's snap, strictly confined, for the Snap Store", { isAdded: true }),
    row('updater', "An app's own updates, whole or of its page alone, each checked against its Ed25519 signature", { isAdded: true }),
    row('app', 'The app host, which makes a project an app on macOS, Linux, Windows, iOS and Android', { isAdded: true }),
    row('dialog', 'Open and message dialogs everywhere, save dialogs on the desktop'),
    row('menu', "The app's menus and context menus, the tray icon and system notifications"),
    row('shell', 'Opens addresses and files outside the app, shows them in the file manager, moves them to the trash'),
    row('clipboard', "The system clipboard's text, read and written whenever the system lets an app", { isAdded: true }),
    row('native-ui', 'Native controls, forms and lists for app pages, with React, Vue and Svelte adapters', { isAdded: true }),
    row('power', 'Tells a desktop page when the system sleeps and wakes'),
    row('language', "An app's language, which follows the system or its user's choice"),
    row('back', "Android's Back, which a page takes while it shows what Back closes"),
    ...Object.entries(mobileSummaries).map(([name, summary]) => row(name, summary, { isAdded: true })),
    row('links', 'URL schemes and, on a phone, the https links of your sites'),
    row('files', 'The files the system opens the app with'),
    row('instance', 'Keeps a desktop app to one instance, handing later launches to the one running'),
    row('shortcuts', "The quick actions of a phone app's icon", { isAdded: true }),
    row('activities', 'Handoff on iOS and macOS, for the user activities the page sets and continues', { isAdded: true }),
    row('page-navigation', "Loads the app's pages and the origins it lists, and opens other links the user follows in the browser"),
    row('page-permissions', 'What a page may use, such as the camera and the microphone'),
    row('page-files', "The system's picker for a page's file input, on macOS and Android"),
    row('page-downloads', "Where a page's downloads go, asking on macOS, iOS and Android and saving to Downloads on Linux"),
    row('page-dialogs', "A page's alert, confirm and prompt, as the system's dialogs"),
    row('page-drops', 'The paths of files dropped on a desktop page, which a web page never gets'),
    row('page-feel', "A page that behaves as an app's own view, not as a web page"),
    row('page-location', 'Navigator.geolocation on macOS, which WKWebView leaves out'),
    row('conan', 'C and C++ packages from ConanCenter, each built with the toolchain of the target it links into', { isAdded: true }),
    row('cargo', "Crates from crates.io, which a project's Rust uses and imports with the cargo: prefix", { isAdded: true }),
    row('cpp', 'C and C++ headers, as crossbind binds them through SWIG, with the settings a library gives its own', { isAdded: true }),
    row('rust', 'Rust, as crossbind binds it: .rs files, the crates cargo declares, cargo: imports and cargo packages', { isAdded: true }),
    row('vite', "crossbind() in Vite's plugin list, for a web build, an app's and a preview"),
    row('rollup', "crossbind() in Rollup's and Rolldown's plugin lists"),
    row('webpack', "crossbind() in webpack's and Rspack's plugin lists, its loader and its dev server's middleware included"),
    row('rsbuild', "crossbind() in Rsbuild's plugin list, its dev server's middleware and headers included"),
    row('esbuild', "crossbind() in esbuild's and Bun's plugin lists, for a web build"),
    row('metro', "crossbind(config) around Metro's config, for React Native and Expo, the web's export included"),
    row('next', 'crossbind(nextConfig) around a Next.js config, under Turbopack or webpack'),
    row('react-native', 'React Native and Expo apps: their native module, their builds and "plugins": ["crossbind"] in Expo\'s config', { isAdded: true }),
    row('godot', "A Godot project's C++ as a GDExtension, and its export handed to crossbind's installers and stores", { isAdded: true }),
    row('unity', 'Package C# scripts and macOS native plug-ins for Unity Package Manager', { isAdded: true }),
    row('unreal', 'Package an Unreal Engine runtime plugin with prebuilt Windows x64 DLLs', { isAdded: true }),
    row('defold', 'Package C++ and Rust static libraries as Defold native extensions for macOS arm64', { isAdded: true }),
    row('cocos', 'Package a native Cocos Creator plugin and install it in a macOS export', { isAdded: true }),
    row('steam-deck', 'Package a Linux x64 game with a portable launcher and an offline Steam Deck depot preview', { isAdded: true }),
    row('quest', 'An Android app in a window on Meta Quest headsets', { isAdded: true }),
    row('openxr', 'OpenXR for Godot exports and native Android and Windows apps', { isAdded: true }),
    row('fastly', 'Build Fastly Compute packages from C++, Rust or WebAssembly', { isAdded: true }),
    row('lambda', 'Package native Node.js functions for AWS Lambda on Linux', { isAdded: true }),
    row('vercel', 'Package Linux Node.js functions for Vercel Build Output API v3', { isAdded: true }),
    row('quickjs', 'Run JavaScript with C++ or Rust bindings in a QuickJS executable', { isAdded: true }),
    row('web-extension', 'Package offline Manifest V3 extensions with a popup and a background worker for Chrome, Firefox and Safari', { isAdded: true }),
    row('figma', 'Package a Figma plugin with WebAssembly embedded in its UI', { isAdded: true }),
    row('obsidian', 'Package an Obsidian plugin with optional embedded WebAssembly', { isAdded: true }),
    row('vscode', 'Package VS Code extensions for the local desktop and web extension hosts', { isAdded: true }),
    row('uxp', 'Build a Photoshop UXP hybrid plugin for macOS or check its native code in Node.js', { isAdded: true }),
    row('tv', 'Package a web page for Samsung Tizen and LG webOS TVs', { isAdded: true }),
    row('android-tv', 'Build Android TV APKs and app bundles with native C++ libraries', { isAdded: true }),
    row('wear-os', 'Build Wear OS APKs and app bundles with native C++ libraries and Hermes', { isAdded: true }),
    row('tvos', 'Build SwiftUI apps and native archives for tvOS devices and simulators', { isAdded: true }),
    row('visionos', 'Build SwiftUI apps and native archives for visionOS devices and simulators', { isAdded: true }),
    row('watchos', 'Build SwiftUI apps and native archives for watchOS devices and simulators', { isAdded: true }),
    row('harmonyos', 'Prepare HarmonyOS native modules and build C++ and Rust bridges for ArkTS', { isAdded: true }),
    row('raspberry-pi', 'Build a fullscreen Linux ARM64 kiosk and package it for Debian on Raspberry Pi', { isAdded: true }),
    row('freebsd', 'Build FreeBSD amd64 executables and Node-API addons with Clang', { isAdded: true }),
];

// The community's rows, each under the category its package names or Other, as npm served them when the site was
// built (scripts/site/build-community-catalog.mjs): their words are their authors', shown as written.
// Each adds by its name alone, as its own tags are its author's.
export const COMMUNITY_ROWS = communityCatalog.rows.map((item) => ({
    ...item, role: 'community', platforms: null, install: `npx crossbind add ${item.name}`,
}));

const ROWS = [...LIBRARY_ROWS, ...EXTENSION_ROWS];

// Ours first under each heading, then the community's; a heading with no row is left out. Other comes last, rows with
// no category of their own under it: a community package's that names none of the list.
export const CATALOG_GROUPS = [
    ...CATEGORY_GROUPS.map((group) => ({
        id: group.id,
        label: group.label,
        intro: group.id === 'libraries' ? LIBRARIES_INTRO : null,
        categories: group.categories
            .map((category) => ({ id: category.id, label: category.label, rows: [...ROWS, ...COMMUNITY_ROWS].filter((item) => item.category === category.id) }))
            .filter((category) => category.rows.length),
        rows: [],
    })),
    { id: OTHER.id, label: OTHER.label, intro: null, categories: [], rows: COMMUNITY_ROWS.filter((item) => item.category === OTHER.id) },
].filter((group) => group.categories.length || group.rows.length);

// The row a library's or an extension's page at `href` opens from, with its group and category, for the page's head.
export function catalogEntryOf(href) {
    for (const group of CATALOG_GROUPS) {
        for (const category of group.categories) {
            const row = category.rows.find((item) => item.href === href);
            if (row) return { group, category, row };
        }
    }
    throw new Error(`No row of /extensions/ opens ${href}`);
}

// Each extension's own page: its README's sections, with its package's npm page and source beside its name.
export const EXTENSION_PAGES = extensionPages.map((extension) => ({
    kind: 'extension',
    slug: extension.name,
    title: extension.name,
    description: extension.lede,
    lede: extension.lede,
    section: 'Extensions',
    path: `/extensions/${extension.name}`,
    href: `${EXTENSIONS_URL}${extension.name}/`,
    extension,
    links: [
        { label: 'npm', href: `https://www.npmjs.com/package/${extension.package}` },
        { label: 'Source', href: extension.homepage },
    ],
    blocks: extension.blocks,
}));

const rowLine = (item) =>
    item.kind === 'library'
        ? fill('[{name}]({href}): {summary}', { name: item.name, href: item.href, summary: item.summary }, ['summary'])
        : fill('[{name}]({href}): {shown}', { name: item.name, href: item.href, shown: item.shown }, ['shown']);
// A community package's line for search and llms.txt, as its author wrote it, its words kept from reading as Markdown.
const communityLine = (item) => `[${item.name}](${item.href}): ${item.summary.replace(/[[\]()<>`*_\\]/g, ' ').replace(/\s+/g, ' ').trim()}`;

// A category's rows as blocks: ours, then the community's, which no language translates.
const rowBlocks = (rows) => [
    ...(rows.some((item) => item.kind !== 'community') ? [{ type: 'ul', items: rows.filter((item) => item.kind !== 'community').map(rowLine) }] : []),
    ...(rows.some((item) => item.kind === 'community') ? [{ type: 'ul', verbatim: true, items: rows.filter((item) => item.kind === 'community').map(communityLine) }] : []),
];

export default {
    kind: 'extensions',
    slug: 'extensions',
    title: 'Extensions',
    description: msg("crossbind's prebuilt C and C++ libraries and its extensions: an app's menus, dialogs, installers, updates and store uploads, and the tools a project builds with."),
    lede: COMMUNITY_ROWS.length
        ? msg("Prebuilt C and C++ libraries, what an app needs beyond its page, how it ships, and the tools a project builds with. crossbind's own come first under each heading.")
        : msg('Prebuilt C and C++ libraries, what an app needs beyond its page, how it ships, and the tools a project builds with.'),
    section: 'Extensions',
    path: '/extensions',
    href: EXTENSIONS_URL,
    groups: CATALOG_GROUPS,
    blocks: [
        ...CATALOG_GROUPS.flatMap((group) => [
            { type: 'h2', id: group.id, text: group.label },
            ...(group.intro ? [{ type: 'p', text: group.intro }] : []),
            ...group.categories.flatMap((category) => [{ type: 'h3', id: category.id, text: category.label }, ...rowBlocks(category.rows)]),
            ...rowBlocks(group.rows),
        ]),
        ...WASI_TOOLS_BLOCKS,
        {
            type: 'p',
            text: `You can replace any of these, leave one out or write your own: [the guide](${GUIDE_URL}) shows how. Every extension carries the npm keyword [crossbind-extension](${NPM_KEYWORD_URL}), these included; crossbind does not review the ones others publish.`,
        },
    ],
};
