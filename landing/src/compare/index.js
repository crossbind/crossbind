import { fill, msg } from '../i18n/index.js';
import CAPACITOR from './capacitor.js';
import DENO_DESKTOP from './deno-desktop.js';
import ELECTROBUN from './electrobun.js';
import ELECTRON_ALTERNATIVES from './electron-alternatives.js';
import ELECTRON from './electron.js';
import EMSCRIPTEN from './emscripten.js';
import EXACT from './exact.js';
import EXPO from './expo.js';
import NAPI_RS from './napi-rs.js';
import NATIVE_SHELL from './native-shell.js';
import NEUTRALINOJS from './neutralinojs.js';
import NITRO_MODULES from './nitro-modules.js';
import NITROUI from './nitroui.js';
import NODE_ADDON_API from './node-addon-api.js';
import ONE from './one.js';
import { CROSSBIND_IS, byTool, h2, link, p, sourced } from './page.js';
import { day } from './results.js';
import TAURI from './tauri.js';
import { ALL_TOOLS, APP_TOOLS, BINDING_TOOLS, FACTS_READ_AT, NODE_APIS, comparedApps, comparedBindings, coverageOf, docsOf } from './tools.js';
import UNIFFI from './uniffi.js';
import WAILS from './wails.js';
import WASM_BINDGEN from './wasm-bindgen.js';

// The comparisons, in the order and the groups of the sidebar (ComparePage.jsx).
export const COMPARE_GROUPS = [
    {
        label: msg('Apps'),
        pages: [ELECTRON, TAURI, ELECTROBUN, DENO_DESKTOP, WAILS, NEUTRALINOJS, CAPACITOR, EXPO, NITROUI, EXACT, ONE, NATIVE_SHELL, ELECTRON_ALTERNATIVES],
    },
    { label: msg('C++ and Rust'), pages: [EMSCRIPTEN, WASM_BINDGEN, NAPI_RS, NODE_ADDON_API, NITRO_MODULES, UNIFFI] },
];
export const COMPARE_PAGES = COMPARE_GROUPS.flatMap(({ pages }) => pages);

// /compare/: every tool at once. The first table says what each covers, the others how the tools that build apps and the
// tools that call native code differ.

const TITLE = 'How crossbind compares';
const others = ALL_TOOLS.filter(docsOf);

export default {
    kind: 'compare',
    slug: 'compare',
    title: TITLE,
    headTitle: 'crossbind vs Electron, Tauri, Emscripten and more',
    description: 'Most tools cover one platform or one language. crossbind builds one JavaScript codebase for web, mobile, desktop, server and CLI. See which tool covers what.',
    lede: fill('crossbind {is} The other tools here cover part of that.', { is: CROSSBIND_IS }, ['is']),
    section: 'Compare',
    path: '/compare',
    href: '/compare/',
    blocks: [
        h2('coverage', 'What each tool covers'),
        p('Select a tool to see it next to crossbind.'),
        byTool(coverageOf(ALL_TOOLS)),
        p('A check means the tool builds your code for that platform. You can also host the page of an Electron or Tauri app as a website, but its native code runs only in the app.'),
        h2('apps', 'Tools that build apps'),
        byTool(comparedApps(APP_TOOLS, ['Programming language', 'Web engine', 'Native UI', NODE_APIS])),
        p(`Looking for a desktop framework that does not bundle a browser? See ${link(ELECTRON_ALTERNATIVES.title, ELECTRON_ALTERNATIVES.href)}.`),
        h2('bindings', 'Tools that call C++ and Rust from JavaScript'),
        byTool(comparedBindings(BINDING_TOOLS, ['Languages', 'Bindings', 'React Native', 'TypeScript types'])),
        sourced({ title: TITLE, day: day(FACTS_READ_AT), docs: others.map((tool) => link(tool, docsOf(tool))) }),
    ],
};
