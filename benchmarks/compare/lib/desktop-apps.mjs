import fs from 'node:fs';
import path from 'node:path';
import { cargo, cargoEnv, crateVersions } from './cargo.mjs';
import { run } from './exec.mjs';
import { bin, edit, editJson, folderOf, install, ownHome, remove, runIn, versionsOf, write } from './project.mjs';
import { GREET_H, GREET_RS, SAMPLES, helper, printsCpp, printsRust } from './samples.mjs';
import { CRATES, VERSIONS, pinned } from './versions.mjs';

// The desktop apps: a page that shows what a native function answers, in the project each tool's own template makes.
export const NAME = 'greet-study';
const APP_ID = 'dev.crossbind.greetstudy';
const ARCH = process.arch;
const WINDOW = { width: 1024, height: 768 };

// The commands that run from outside a project: what a project installs may be packed into its app.
const TOOLS = folderOf('desktop', 'tools');
const [DENO, NEU] = ['deno', 'neu'].map((tool) => bin(TOOLS, tool));
const WAILS = path.join(TOOLS, 'bin/wails3');
// Go keeps its modules for every project, and what it compiles beside each. It never fetches another Go.
const goEnv = (work) => ({
    GOPATH: path.join(TOOLS, 'go'), GOBIN: path.dirname(WAILS), GOCACHE: path.join(path.dirname(work), 'go-build'), GOFLAGS: '-modcacherw', GOTOOLCHAIN: 'local',
    PATH: `${path.dirname(WAILS)}:${process.env.PATH}`,
});
export async function installTools() {
    write(TOOLS, { 'package.json': '{ "private": true }\n' });
    await install(TOOLS, { devPackages: ['deno', '@neutralinojs/neu'] });
    await run('go', ['install', `github.com/wailsapp/wails/v3/cmd/wails3@v${VERSIONS.wails}`], { env: { ...ownHome(TOOLS), ...goEnv(TOOLS) } });
}

// Runs a build's commands one after the other. Returns the milliseconds they took together.
async function runAll(work, commands) {
    let ms = 0;
    for (const [command, ...args] of commands) ms += (await run(command, args, { cwd: work, env: ownHome(work) })).ms;
    return { ms };
}
const versionIn = (work, file, pattern) => fs.readFileSync(path.join(work, file), 'utf8').match(pattern)[1];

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

export const APPS = {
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
    electrobun: {
        generator: [pinned('electrobun'), 'init'],
        template: ['--template=hello-world'],
        setUp(work) {
            const { shell, 'src/bun/index.ts': main, 'src/mainview/index.ts': view, ...files } = SAMPLES.ELECTROBUN;
            write(work, {
                ...files,
                'greet.h': printsCpp(GREET_H),
                'library.sh': shell,
                'src/bun/index.ts': main.replace('  rpc,\n});', `  rpc,\n  frame: { x: 0, y: 0, width: ${WINDOW.width}, height: ${WINDOW.height} },\n});`),
                'src/mainview/index.html': page('index.js'),
                'src/mainview/index.ts': showing(view, '(name) => rpc.request.greet({ name })'),
                'src/mainview/shown.js': SHOWN,
            });
            edit(work, 'electrobun.config.ts', 'name: "hello-world"', `name: "${NAME}"`);
            edit(work, 'electrobun.config.ts', 'identifier: "helloworld.electrobun.dev"', `identifier: "${APP_ID}.electrobun"`);
            edit(work, 'electrobun.config.ts', '\t\t\t"src/mainview/index.css": "views/mainview/index.css",\n', '\t\t\t"libgreet.dylib": "libgreet.dylib",\n');
        },
        build: (work) => runAll(work, [['sh', 'library.sh'], [path.join(ownHome(work).HOME, '.hutch/bin/hutch'), 'run', 'build']]),
        outputs: ['libgreet.dylib', 'build', 'artifacts'],
        app: `build/stable-macos-${ARCH}/${NAME}.app`,
        // The first launch unpacks the app, and its window then waits for somebody to close it.
        openEnv: { ELECTROBUN_INSTALLER_UI_AUTOCLOSE: '1' },
        installer: 'artifacts/*.dmg',
        versions: (work) => ({ electrobun: versionIn(work, 'hutch.config.ts', /version: "(.+)"/) }),
    },
    deno: {
        generator: [DENO, 'init'],
        template: [],
        setUp(work) {
            const { shell, 'main.ts': main, 'page.js': script, ...files } = SAMPLES.DENO;
            editJson(work, 'deno.json', (config) => ({ ...config, desktop: { app: { name: NAME, identifier: `${APP_ID}.deno` } } }));
            write(work, {
                ...files,
                'greet.h': printsCpp(GREET_H),
                'library.sh': shell,
                'main.ts': `${main.replace('new Deno.BrowserWindow()', `new Deno.BrowserWindow(${JSON.stringify(WINDOW)})`)}
Deno.serve(async (request) => {
  const { pathname } = new URL(request.url);
  const file = pathname === '/' ? '/index.html' : pathname;
  const text = await Deno.readTextFile(new URL(\`./page\${file}\`, import.meta.url));
  return new Response(text, { headers: { 'content-type': file.endsWith('.js') ? 'text/javascript' : 'text/html' } });
});
`,
                'page/index.html': page('/page.js'),
                'page/page.js': showing(script, '(name) => bindings.greet(name)'),
                'page/shown.js': SHOWN,
            });
        },
        build: (work) => runAll(work, [
            ['sh', 'library.sh'],
            [DENO, 'desktop', '--allow-ffi', '--allow-read', '--include', 'libgreet.dylib', '--include', 'page', '--output', `release/${NAME}.dmg`, 'main.ts'],
        ]),
        outputs: ['libgreet.dylib', 'release'],
        app: `release/${NAME}.app`,
        installer: 'release/*.dmg',
        versions: () => ({ deno: VERSIONS.deno }),
    },
    wails: {
        generator: [WAILS, 'init', '-n'],
        template: ['-t', 'vanilla-js', '-productname', NAME, '-productidentifier', `${APP_ID}.wails`],
        env: goEnv,
        setUp(work) {
            const { 'main.js': script, ...files } = SAMPLES.WAILS;
            remove(work, ['frontend/public/*']);
            write(work, {
                ...files,
                'greet.h': printsCpp(GREET_H),
                'main.go': `package main

import (
	"embed"
	"log"

	"github.com/wailsapp/wails/v3/pkg/application"
)

//go:embed all:frontend/dist
var assets embed.FS

func main() {
	app := application.New(application.Options{
		Name:     "${NAME}",
		Services: []application.Service{application.NewService(&GreetService{})},
		Assets:   application.AssetOptions{Handler: application.AssetFileServerFS(assets)},
	})
	app.Window.NewWithOptions(application.WebviewWindowOptions{Width: ${WINDOW.width}, Height: ${WINDOW.height}, URL: "/"})
	if err := app.Run(); err != nil {
		log.Fatal(err)
	}
}
`,
                'frontend/index.html': page('/src/main.js'),
                'frontend/src/main.js': showing(script, '(name) => GreetService.Greet(name)'),
                'frontend/src/shown.js': SHOWN,
            });
        },
        build: (work) => run(WAILS, ['task', 'darwin:package:dmg'], { cwd: work, env: { ...ownHome(work), ...goEnv(work) } }),
        outputs: ['bin', '../go-build', 'frontend/dist', 'frontend/bindings'],
        app: `bin/${NAME}.app`,
        installer: 'bin/*.dmg',
        versions: (work) => ({ wails: versionIn(work, 'go.mod', /wails\/v3 v(\S+)/) }),
    },
    // Neither neu nor its builder plugin packs a program beside the app's own, so this makes the bundle that plugin would,
    // with the C++ program in it.
    neutralinojs: {
        generator: [NEU, 'create'],
        template: [],
        setUp(work) {
            const { shell, 'main.cpp': program, 'main.js': script } = SAMPLES.NEUTRALINO;
            remove(work, ['resources/icons/logo.gif', 'resources/styles.css']);
            write(work, {
                'greet.h': printsCpp(GREET_H),
                'main.cpp': program,
                'program.sh': shell,
                'resources/index.html': page('/js/main.js').replace('<script', '<script src="/js/neutralino.js"></script><script'),
                'resources/js/main.js': showing(script, '(name) => Neutralino.os.execCommand(`"${NL_PATH}/greet" "${name}"`).then(({ stdOut }) => stdOut)'),
                'resources/js/shown.js': SHOWN,
                'Info.plist': `<?xml version="1.0" encoding="UTF-8"?>
<!DOCTYPE plist PUBLIC "-//Apple//DTD PLIST 1.0//EN" "http://www.apple.com/DTDs/PropertyList-1.0.dtd">
<plist version="1.0">
<dict>
    <key>CFBundleExecutable</key><string>${NAME}</string>
    <key>CFBundleIdentifier</key><string>${APP_ID}.neutralinojs</string>
    <key>CFBundleName</key><string>${NAME}</string>
    <key>CFBundlePackageType</key><string>APPL</string>
    <key>CFBundleShortVersionString</key><string>1.0.0</string>
</dict>
</plist>
`,
                'pack.sh': `set -e
contents=release/${NAME}.app/Contents
mkdir -p $contents/MacOS $contents/Resources
cp Info.plist $contents
cp dist/${NAME}/resources.neu $contents/Resources
cp dist/${NAME}/${NAME}-mac_${ARCH} $contents/MacOS/${NAME}
cp dist/${NAME}/resources.neu greet $contents/MacOS
hdiutil create -volname ${NAME} -srcfolder release/${NAME}.app -format UDZO release/${NAME}.dmg
`,
            });
            editJson(work, 'neutralino.config.json', (config) => ({
                ...config, applicationId: `${APP_ID}.neutralinojs`, modes: { ...config.modes, window: { ...config.modes.window, ...WINDOW } },
            }));
        },
        build: (work) => runAll(work, [['sh', 'program.sh'], [NEU, 'build'], ['sh', 'pack.sh']]),
        outputs: ['greet', 'dist', 'release'],
        app: `release/${NAME}.app`,
        installer: 'release/*.dmg',
        versions: (work) => ({ neutralinojs: versionIn(work, 'neutralino.config.json', /"binaryVersion": "(.+)"/) }),
    },
};
