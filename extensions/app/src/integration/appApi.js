import { pathToFileURL } from 'node:url';
import upath from 'upath';
import {
    familyOf, getFilteredBuildTargets, recordServedPage, state,
} from '../crossbind.js';
import { checkInstaller, shipApp } from '../actions/appInstaller.js';
import {
    appOutputName, appPlatform, appTargetParams, buildProjectApp, emptyAppOutDir, publishApp,
} from '../actions/buildApp.js';
import {
    PAGE_API_PATH, guardServer, previewGate, previewOf, previewSocketGate,
} from '../utils/previewSession.js';
import { PREVIEW_MODULE_ID, PREVIEW_PLATFORM, previewModuleSource } from '../utils/previewModule.js';
import { resolveAppPageApi } from '../utils/resolveAppHost.js';
import appDevSession from './appDevSession.js';

// An app's page reaches the module in the host the app runs, so its build makes the host, not wasm: this machine's, or
// with CROSSBIND_APP_PLATFORM one per iOS SDK, Android ABI or Linux or Windows arch. iOS and Android keep targets without
// a runtime environment for React Native, which every filter of runtimeEnv lets through.
export function appTargets() {
    const params = appTargetParams();
    const all = getFilteredBuildTargets(params, { buildType: 'release', runtimeEnv: 'app' }) ?? [];
    if (!all[0]) {
        throw new Error(`crossbind: desktop apps build on macOS, Linux and Windows so far, and this machine runs ${process.platform}-${process.arch}.`);
    }
    return { ...familyOf(params, { runtimeEnv: 'app' }), all };
}

// A preview, which crossbind app preview runs: the page takes crossbind/app from the crossbind app on the device, which
// answers PAGE_API_PATH itself, through a module of the project's side, and opens its socket to this server at the one
// address a device reaches; the server answers the device that opened it alone. The web build --cloud uploads takes the
// page's part alone: no server, and no key.
export function previewApi({ fromTool, writtenModule }) {
    const preview = previewOf();
    if (!preview) return null;
    return Object.freeze({
        moduleId: PREVIEW_MODULE_ID,
        pageApiPath: PAGE_API_PATH,
        // Where the dev server listens, and the address and port a device reaches it at.
        server() {
            if (preview.build) throw new Error("crossbind: CROSSBIND_APP_PREVIEW names a preview's web build, which serves nothing: crossbind app preview sets it.");
            return { listen: preview.listen, port: preview.port, address: preview.address };
        },
        async moduleSource() {
            return previewModuleSource(await import(pathToFileURL(resolveAppPageApi()).href));
        },
        // The module as a file in crossbind's build folder, for a tool that resolves an import to a file alone: it loads
        // the page API as the page runs.
        async moduleFile() {
            const source = previewModuleSource(await import(pathToFileURL(resolveAppPageApi()).href), { isLoadedAtRun: true });
            return writtenModule(upath.join(state.config.paths.build, 'preview', 'app.mjs'), source);
        },
        // What the page reads of its platform, as code a define takes.
        platform: PREVIEW_PLATFORM,
        // The folder a tool with no dev server of its own wrote the page to, which crossbind app preview serves or uploads.
        served: (dir) => recordServedPage(fromTool(dir)),
        // The gate stands in front of the server's own handler; the socket gate asks the rule the tool's integration
        // gives, which knows the tool's own socket.
        guard(httpServer, { logger, isSocketAllowed }) {
            if (typeof isSocketAllowed !== 'function') {
                throw new Error("crossbind: a preview's guard takes isSocketAllowed(req), which says whether a socket of the tool's dev server opens.");
            }
            guardServer(httpServer, previewGate(preview, logger));
            httpServer.prependListener('upgrade', previewSocketGate(isSocketAllowed, logger));
        },
    });
}

// What a tool's integration builds an app with, which the api gives as api.app: the app's platform and targets, its
// build, the page put into it, and the dev session.
export const appApi = ({ pageTargets, fromTool, kindOf }) => Object.freeze({
    get platform() {
        return appPlatform();
    },
    get targets() {
        return pageTargets().all;
    },
    // Before the dependencies compile: each app goes beside what installs it, whose names, signing keys and
    // installers stop the build here if they cannot be.
    async check() {
        for (const target of pageTargets().all) await checkInstaller(target);
    },
    async build() {
        for (const target of pageTargets().all) await buildProjectApp(target);
    },
    // The page, once written, goes into the app beside it, or in `apps` where the tool empties the page's folder at
    // every build: one project of every SDK or ABI for iOS and Android, one app per arch for a desktop, which then
    // ships with what installs it. The installers write beside the apps, so they run once every app has its page,
    // which would take their files in.
    async publish(dir, { apps: appsDir = dir } = {}) {
        const page = fromTool(dir);
        const out = fromTool(appsDir);
        const { release, all } = pageTargets();
        const apps = ['ios', 'android'].includes(release.platform) ? [release] : all;
        const published = apps.map((target) => ({ target, to: publishApp(target, { to: `${out}/${appOutputName(target)}`, page }) }));
        for (const { target, to } of published) await shipApp(target, to);
    },
    emptyOutDir: (dir) => emptyAppOutDir(fromTool(dir)),
    dev: (tool) => appDevSession(tool, kindOf),
    // A dev run of crossbind's own session, for a tool with no dev server of its own: the build writes the page
    // alone, says where, and leaves the host, its runtime and the app to the session.
    get isDev() {
        return process.env.CROSSBIND_APP_DEV === '1';
    },
    served: (dir) => recordServedPage(fromTool(dir)),
});
