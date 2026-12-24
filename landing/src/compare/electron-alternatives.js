import { fill } from '../i18n/index.js';
import { SCRIPTS, aboutCrossbind, byTool, comparison, h2, link, p, resultsOf, sourced, tools, versus } from './page.js';
import { DESKTOP, day } from './results.js';
import { FACTS_READ_AT, NODE_APIS, PHONES, comparedApps, docsOf } from './tools.js';

// /compare/electron-alternatives/: the tools that open a web page as a desktop app in the system's own web view.
const TITLE = 'Electron alternatives';
const TOOLS = ['crossbind', 'Electron', 'Tauri', 'Electrobun', 'Deno desktop', 'Wails', 'Neutralinojs'];
const { versions } = DESKTOP;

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
        p('We built the same small app with three of them:'),
        versus(['crossbind', 'Electron', 'Tauri'], DESKTOP.rows(['crossbind', 'electron', 'tauri'], ['appSize', 'memory', 'startup', 'build'])),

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
            note: fill('We measured on {day}, {where}, with crossbind {crossbind}, Electron {electron} and Tauri {tauri}. App size is the macOS disk image, and memory counts every process. [Raw results]({results}). [Run it yourself]({scripts}).', {
                results: resultsOf(DESKTOP), scripts: SCRIPTS, day: DESKTOP.day, where: DESKTOP.where, crossbind: versions.crossbind, electron: versions.electron, tauri: versions.tauri,
            }, ['where']),
        }),
    ],
});
