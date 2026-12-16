import fs from 'node:fs';
import { createNativeBridges, getBuildTargets } from './crossbind.js';
import appLicenseRows from './actions/appLicenses.js';
import buildApp, { bundle, appOutputPath, assertAppRunner, publishApp } from './actions/buildApp.js';
import addAppCommands from './commands.js';
import { appApi, appTargets, previewApi } from './integration/appApi.js';
import { resolveAppPageApi } from './utils/resolveAppHost.js';

// An app built without a bundler has no page; the integration of the tool that builds one puts it in.
async function buildApps(targetParams) {
    const targets = getBuildTargets(targetParams).filter((target) => target.runtimeEnv === 'app');
    if (targets.length === 0) {
        return;
    }
    targets.forEach(assertAppRunner);
    const bridges = createNativeBridges(targets).headers.flatMap((header) => header.bridge ?? []);
    // An iOS or Android app is one project for all its SDKs or ABIs, written once they are built, and every time, as it
    // also takes the app's identity and the host package's template.
    const projects = new Map();
    for (const target of targets) {
        const isProject = ['ios', 'android'].includes(target.platform);
        const built = await buildApp(target, { bridges, force: !isProject && !fs.existsSync(appOutputPath(target)) });
        if (isProject) projects.set(appOutputPath(target), target);
        else if (built) publishApp(target);
    }
    projects.forEach((target) => publishApp(target));
}

// What crossbind asks of the extension that hosts apps: crossbind app's commands, the apps of crossbind build -e app, a
// tool's api.app, api.preview and crossbind/app, the targets of an app's page, and what an app carries for its licenses.
export default Object.freeze({
    bundle: (...args) => bundle(...args),
    commands: addAppCommands,
    buildApps,
    appTargets,
    appApi,
    previewApi,
    pageApi: resolveAppPageApi,
    licenseRows: appLicenseRows,
});
