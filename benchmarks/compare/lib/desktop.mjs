import path from 'node:path';
import { cargo, cargoEnv, crateVersions } from './cargo.mjs';
import { inTurns } from './exec.mjs';
import { buildFootprint, openApp } from './open-app.mjs';
import { edit, editJson, folderOf, install, only, remove, runIn, scaffold, sizeOf, versionsOf, write } from './project.mjs';
import { GREET_H, GREET_RS, SAMPLES, helper, printsCpp, printsRust } from './samples.mjs';
import { CRATES, pinned } from './versions.mjs';

// The desktop apps: a page that shows what a native function answers, in the project each tool's own template makes.
const NAME = 'greet-study';
const APP_ID = 'dev.crossbind.greetstudy';
const ARCH = process.arch;
const WINDOW = { width: 1024, height: 768 };

const page = (script) => `<!doctype html>
<html lang="en">
<head><meta charset="utf-8"><title>greet</title></head>
<body><h1 id="greeting"></h1><script type="module" src="${script}"></script></body>
</html>
`;
const SHOWN = helper('shown.js');
const showing = (sample, call) => `import { shown } from './shown.js';\n${sample}\nshown(${call});\n`;

const crossbindApp = ({ language, native, sample }) => ({
    generator: [pinned('create-crossbind')],
    template: ['Desktop', 'App'],
    async setUp(work) {
        remove(work, ['src/native/*']);
        write(work, {
            'crossbind.config.js': `import app from '@crossbind/extension-app';
import language from '@crossbind/extension-${language}';

export default {
    name: '${NAME}',
    output: 'app',
    platforms: ['host'],
    outDir: 'release',
    extensions: [app({ id: '${APP_ID}.${language}' }), language()],
};
`,
            'index.html': page('/src/main.js'),
            'src/main.js': showing(sample, 'greet'),
            'src/shown.js': SHOWN,
            ...native,
        });
        await install(work, { devPackages: ['crossbind', '@crossbind/extension-app', `@crossbind/extension-${language}`, 'vite'] });
    },
    build: (work) => runIn(work, 'crossbind', ['build', '-a', ARCH]),
    outputs: ['.crossbind', 'dist', 'release'],
    app: `release/${NAME}.app`,
    installer: 'release/*.dmg',
    versions: (work) => versionsOf(work, ['crossbind', '@crossbind/extension-app', `@crossbind/extension-${language}`]),
});

const APPS = {
    crossbind: crossbindApp({ language: 'cpp', native: { 'src/native/greet.h': printsCpp(GREET_H) }, sample: SAMPLES.CROSSBIND.cpp }),
    'crossbind-rust': crossbindApp({ language: 'rust', native: { 'src/native/greet.rs': printsRust(GREET_RS) }, sample: SAMPLES.CROSSBIND.rust }),
    // Forge copies the project before it builds an addon, so an addon built there ships its sources and object files. This
    // one is built first, as `npm install` does, and only it is packed.
    electron: {
        generator: [pinned('create-electron-app')],
        template: [],
        async setUp(work) {
            // Before `binding.gyp` is there, which npm would build at once.
            await install(work, { packages: ['node-addon-api'], devPackages: ['electron', '@electron-forge/maker-dmg'] });
            const { 'main.js': main, 'renderer.js': renderer, 'addon.cc': addon, ...files } = SAMPLES.ELECTRON;
            remove(work, ['src']);
            write(work, {
                ...files,
                'native/addon.cc': addon,
                'native/greet.h': printsCpp(GREET_H),
                'main.js': `${main}
const path = require('node:path');
const { app, BrowserWindow } = require('electron');

app.whenReady().then(() => {
  const window = new BrowserWindow({ ...${JSON.stringify(WINDOW)}, webPreferences: { preload: path.join(__dirname, 'preload.js') } });
  window.loadFile('index.html');
});
`,
                'index.html': page('./renderer.js'),
                'renderer.js': showing(renderer, 'window.native.greet'),
                'shown.js': SHOWN,
            });
            edit(work, 'forge.config.js', 'asar: true,', 'asar: true,\n    ignore: [/^\\/(binding\\.gyp|native|build\\/(?!Release$|Release\\/greet\\.node$))/],');
            editJson(work, 'package.json', (manifest) => ({ ...manifest, main: 'main.js' }));
        },
        async build(work) {
            const addon = await runIn(work, 'node-gyp', ['rebuild']);
            const app = await runIn(work, 'electron-forge', ['make', '--targets', '@electron-forge/maker-dmg']);
            return { ms: addon.ms + app.ms };
        },
        outputs: ['build', 'out'],
        app: `out/${NAME}-darwin-${ARCH}/${NAME}.app`,
        installer: `out/make/dmg/${ARCH}/*.dmg`,
        versions: (work) => versionsOf(work, ['electron', '@electron-forge/cli', 'node-addon-api']),
    },
    tauri: {
        generator: [pinned('create-tauri-app')],
        template: ['--manager', 'npm', '--template', 'vanilla-ts', '--yes'],
        async setUp(work) {
            write(work, {
                'src-tauri/src/lib.rs': printsRust(SAMPLES.TAURI['lib.rs']),
                'index.html': page('/src/main.ts'),
                'src/main.ts': showing(SAMPLES.TAURI['main.ts'], "(name) => invoke('greet', { name })"),
                'src/shown.js': SHOWN,
                'src/shown.d.ts': 'export function shown(greet: (name: string) => Promise<unknown>): Promise<void>;\n',
            });
            editJson(work, 'src-tauri/tauri.conf.json', (config) => ({
                ...config, identifier: `${APP_ID}.tauri`, app: { ...config.app, windows: config.app.windows.map((window) => ({ ...window, ...WINDOW })) },
            }));
            await install(work, { packages: ['@tauri-apps/api'], devPackages: ['@tauri-apps/cli'] });
            await cargo(work, 'src-tauri', ['add', '--quiet', `tauri@=${CRATES.tauri}`]);
        },
        // With CI set, the disk image is made without a Finder window to lay it out in.
        build: (work) => runIn(work, 'tauri', ['build'], { ...cargoEnv(work), CI: 'true' }),
        outputs: ['src-tauri/target', 'dist'],
        app: `src-tauri/target/release/bundle/macos/${NAME}.app`,
        installer: 'src-tauri/target/release/bundle/dmg/*.dmg',
        versions: (work) => ({ ...versionsOf(work, ['@tauri-apps/cli', '@tauri-apps/api']), ...crateVersions(work, 'src-tauri', ['tauri', 'wry']) }),
    },
};

export default async function measure({ rounds, builds, ready, log }) {
    if (process.platform !== 'darwin') throw new Error('the desktop apps are measured on macOS');
    const names = Object.keys(APPS);
    const work = (name) => path.join(folderOf('desktop', name), NAME);
    const footprint = await buildFootprint(folderOf('desktop', 'tools'));
    const open = (name) => openApp(path.join(work(name), APPS[name].app), { log: path.join(folderOf('desktop', name), 'app.log'), footprint });
    const build = async (name) => {
        remove(work(name), APPS[name].outputs);
        return (await APPS[name].build(work(name))).ms;
    };

    for (const name of names) await scaffold(work(name), APPS[name].generator, [NAME, ...APPS[name].template]);
    // The first build of each also downloads what the tool needs.
    await Promise.all(names.map(async (name) => {
        await APPS[name].setUp(work(name));
        log(`${name}: first build in ${await build(name)} ms`);
    }));

    await ready();
    const built = await inTurns(names, builds, build);
    log(`built: ${JSON.stringify(built)}`);
    // Every app opens once unmeasured first, as macOS checks a new app on its first launch.
    for (const name of names) await open(name);
    await ready();
    const opened = await inTurns(names, rounds, open);
    log(`opened: ${JSON.stringify(opened)}`);
    return {
        versions: Object.assign({}, ...names.map((name) => APPS[name].versions(work(name)))),
        runs: Object.fromEntries(names.map((name) => [name, {
            appSize: sizeOf(only(work(name), APPS[name].installer)),
            memory: opened[name].map(({ memory }) => memory),
            startup: opened[name].map(({ startup }) => startup),
            build: built[name],
        }])),
    };
}
