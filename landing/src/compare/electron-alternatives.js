import { fill } from '../i18n/index.js';
import { SCRIPTS, aboutCrossbind, byTool, comparison, h2, link, p, resultsOf, sourced, tools, versus } from './page.js';
import { APP_ROWS, DESKTOP, day } from './results.js';
import { FACTS_READ_AT, NODE_APIS, PHONES, comparedApps, docsOf } from './tools.js';

// /compare/electron-alternatives/: the tools that open a web page as a desktop app in the system's own web view.
const TITLE = 'Electron alternatives';
// Each by its name in the study.
const STUDIED = { crossbind: 'crossbind', Electron: 'electron', Tauri: 'tauri', Electrobun: 'electrobun', 'Deno desktop': 'deno', Wails: 'wails', Neutralinojs: 'neutralinojs' };
const TOOLS = Object.keys(STUDIED);

export default comparison('electron-alternatives', {
    updatedAt: DESKTOP.measuredAt,
    title: TITLE,
    headTitle: 'Electron alternatives that keep your web UI',
    description: 'Tauri, Electrobun, Deno desktop, Wails, Neutralinojs and crossbind run your web UI without bundling a browser. See which also run on phones and the web.',
    lede: 'Electron puts a whole browser and Node.js inside every app. The other tools here use the web view the system already has, so their apps are smaller.',
    blocks: [
        aboutCrossbind,
        byTool(comparedApps(TOOLS, ['Programming language', 'Native code', NODE_APIS, PHONES, 'Web', 'Auto-update', 'License'])),
        p('All seven build apps for macOS, Windows and Linux. Electrobun and Deno desktop can bundle Chromium too, when you ask them to.'),

        h2('size', 'App size, memory and startup time'),
        p('We built the same small app with each of them:'),
        byTool(versus(TOOLS, DESKTOP.rows(Object.values(STUDIED), APP_ROWS))),

        h2('pick', 'When to pick each'),
        tools({
            crossbind: 'when you want the same code on phones and the web too, or have C++ or Rust to call from the page.',
            Electron: 'when the app needs Node.js, or the same browser engine on every computer.',
            Tauri: 'when you want the app on phones too, and its core in Rust.',
            Electrobun: 'when you want to write the whole app in TypeScript, on Bun.',
            'Deno desktop': 'when you want Node.js APIs and npm packages, but a smaller app than Electron\'s.',
            Wails: 'when you write Go.',
            Neutralinojs: 'when a small app in plain JavaScript is enough.',
        }),

        sourced({
            title: TITLE,
            day: day(FACTS_READ_AT),
            docs: TOOLS.filter(docsOf).map((tool) => link(tool, docsOf(tool))),
            note: fill('We measured on {day}, {where}, with {versions}. App size is the macOS disk image, which we made ourselves for Neutralinojs, and memory counts every process. [Raw results]({results}). [Run it yourself]({scripts}).', {
                results: resultsOf(DESKTOP), scripts: SCRIPTS, day: DESKTOP.day, where: DESKTOP.where, versions: TOOLS.map((tool) => `${tool} ${DESKTOP.versions[STUDIED[tool]]}`),
            }, ['where']),
        }),
    ],
});
