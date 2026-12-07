import fs from 'node:fs';
import path from 'node:path';
import { createRequire } from 'node:module';
import { assertCompanion, hostOf, state } from '../crossbind.js';

const PKG = '@crossbind/extension-app';
const ROOT = path.resolve(import.meta.dirname, '..', '..');

// The host's folder: the one crossbind.config.js lists, whose release crossbind checks as it loads the host, else this
// package's own.
export default function resolveAppHostRoot() {
    return hostOf(state.config?.extensions)?.root ?? ROOT;
}

// The embind runtime ships in @crossbind/core-embind-jsi, a dependency of the app host package.
export function resolveAppEmbindJsiRoot() {
    const req = createRequire(path.join(resolveAppHostRoot(), 'package.json'));
    const root = path.dirname(fs.realpathSync(req.resolve('@crossbind/core-embind-jsi/package.json')));
    assertCompanion(root);
    return root;
}

// crossbind/app as an app's page imports it, which the app host assembles with what crossbind's own extensions give the page.
export function resolveAppPageApi() {
    const file = path.join(resolveAppHostRoot(), 'js', 'app.js');
    if (!fs.existsSync(file)) throw new Error(`crossbind: the app host at ${resolveAppHostRoot()} has no crossbind/app for an app's page: update ${PKG} to match crossbind.`);
    return fs.realpathSync(file);
}
