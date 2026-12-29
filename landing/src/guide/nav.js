import { AGENT_URL } from '../data.js';
import { bookOf } from '../docs/book.js';
import appLanguages from './pages/app-languages.js';
import appStore from './pages/app-store.js';
import apps from './pages/apps.js';
import browser from './pages/browser.js';
import conan from './pages/conan.js';
import cpp from './pages/cpp.js';
import cratesIo from './pages/crates-io.js';
import customBindings from './pages/custom-bindings.js';
import customizingABuild from './pages/customizing-a-build.js';
import dataFiles from './pages/data-files.js';
import edge from './pages/edge.js';
import electron from './pages/electron.js';
import esbuildBun from './pages/esbuild-bun.js';
import executables from './pages/executables.js';
import files from './pages/files.js';
import firstAppStoreRelease from './pages/first-app-store-release.js';
import githubReleases from './pages/github-releases.js';
import googlePlay from './pages/google-play.js';
import howItWorks from './pages/how-it-works.js';
import installers from './pages/installers.js';
import integrations from './pages/integrations.js';
import introduction from './pages/introduction.js';
import licenses from './pages/licenses.js';
import mcp from './pages/mcp.js';
import menusAndTray from './pages/menus-and-tray.js';
import metaHorizonStore from './pages/meta-horizon-store.js';
import metro from './pages/metro.js';
import migration from './pages/migration.js';
import nativeFunctions from './pages/native-functions.js';
import nativeUI from './pages/native-ui.js';
import nextjs from './pages/nextjs.js';
import node from './pages/node.js';
import objectLifetime from './pages/object-lifetime.js';
import performance from './pages/performance.js';
import prebuiltLibraries from './pages/prebuilt-libraries.js';
import publishingALibrary from './pages/publishing-a-library.js';
import quickStart from './pages/quick-start.js';
import reactNative from './pages/react-native.js';
import remoteBuilds from './pages/remote-builds.js';
import rollup from './pages/rollup.js';
import rsbuild from './pages/rsbuild.js';
import rust from './pages/rust.js';
import snapStore from './pages/snap-store.js';
import threads from './pages/threads.js';
import troubleshooting from './pages/troubleshooting.js';
import updates from './pages/updates.js';
import usingExtensions from './pages/using-extensions.js';
import virtualReality from './pages/virtual-reality.js';
import vite from './pages/vite.js';
import webpackRspack from './pages/webpack-rspack.js';
import windows from './pages/windows.js';
import wingetMicrosoftStore from './pages/winget-microsoft-store.js';
import writingAnExtension from './pages/writing-an-extension.js';

// The guide's one source of order, a book of the docs (docs/book.js): its sidebar, reading order (prev/next), the
// search index, the prerender route list and the sitemap all derive from the groups below.
//
// This file must stay importable from Node with no JSX and no CSS: vite.config.js reads it to
// emit the sitemap.

export const GUIDE_BASE = '/guide';

export const GUIDE = bookOf('guide', GUIDE_BASE, [
    {
        label: 'Get started',
        pages: [introduction, quickStart, howItWorks, usingExtensions, integrations, mcp],
        links: [{ title: 'Agent setup', href: AGENT_URL }],
    },
    { label: 'Native code', pages: [cpp, rust, prebuiltLibraries, cratesIo, conan, objectLifetime, customBindings] },
    { label: 'Platforms', pages: [browser, node, edge, electron, reactNative, executables, virtualReality] },
    { label: 'Tools', pages: [vite, webpackRspack, rollup, rsbuild, esbuildBun, nextjs, metro] },
    { label: 'Files and threads', pages: [files, dataFiles, threads] },
    { label: 'Build', pages: [performance, customizingABuild, remoteBuilds] },
    { label: 'Apps', pages: [apps, windows, menusAndTray, nativeFunctions, nativeUI, appLanguages] },
    { label: 'Distribute', pages: [installers, updates, firstAppStoreRelease, appStore, googlePlay, githubReleases, wingetMicrosoftStore, snapStore, metaHorizonStore, licenses] },
    { label: 'Extending', pages: [writingAnExtension, publishingALibrary] },
    { label: 'Help', pages: [troubleshooting, migration] },
]);

export const guideHref = GUIDE.href;

export const GUIDE_SECTIONS = GUIDE.sections;

export const GUIDE_PAGES = GUIDE.pages;

export const GUIDE_ROUTES = GUIDE_PAGES.map((page) => page.href);

// Both '/guide/quick-start/' (what the browser shows) and '/guide/quick-start' (what the
// prerenderer passes) have to resolve to the same page.
export function normalizePath(url = '/') {
    const path = String(url).split('?')[0].split('#')[0];
    const trimmed = path.replace(/\/+$/, '');
    return trimmed || '/';
}

export function findGuidePage(url) {
    const path = normalizePath(url);
    return GUIDE_PAGES.find((page) => page.path === path) || null;
}

export const getNeighbours = GUIDE.neighbours;
