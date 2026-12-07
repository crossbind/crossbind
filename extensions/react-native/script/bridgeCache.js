import fs from 'node:fs';
import { fileURLToPath } from 'node:url';
import {
    state, findFiles, computeInputStamp, languageInputs,
} from './crossbind.js';

const SOURCE_EXTS = ['js', 'jsx', 'ts', 'tsx', 'mjs', 'cjs'];

// The Metro run in build_js.js exists for its side effect (SWIG bridges from .h imports)
// plus the bridge bundle. Its effective inputs are the app and dependency sources; the
// node_modules graph is approximated by the package.json files (versions) — escape hatch:
// CROSSBIND_NO_BRIDGE_CACHE=1.
function computeStampHash(platform) {
    const roots = [
        state.config.paths.project,
        ...state.config.allDependencies.map((d) => d.paths.project),
    ];
    // Native roots may sit outside the project (a shared kit dir): inputs too.
    for (const root of state.config.paths.native) {
        if (!roots.some((r) => root === r || root.startsWith(`${r}/`))) roots.push(root);
    }
    const exts = SOURCE_EXTS;
    // A language's file is read on import, its bridge made from it, so an edit to one, a header among them, regenerates
    // its bridge too: each language names its files, those under folders of its own outside the project as well.
    const extraFiles = [
        `${state.config.paths.cli}/../package.json`,
        fileURLToPath(new URL('../package.json', import.meta.url)),
        ...languageInputs({ roots }),
    ];
    return computeInputStamp(roots, exts, extraFiles, `platform:${platform}`);
}

const stampPath = (platform) => `${state.config.paths.build}/bridge-stamp-${platform}.json`;

export function isBridgeFresh(platform, bundleOutput) {
    if (process.env.CROSSBIND_NO_BRIDGE_CACHE === '1') return false;
    let stamp;
    try {
        stamp = JSON.parse(fs.readFileSync(stampPath(platform), 'utf8'));
    } catch (e) {
        return false;
    }
    if (!stamp?.hash || !Array.isArray(stamp.outputs)) return false;
    if (![bundleOutput, ...stamp.outputs].every((file) => fs.existsSync(file))) return false;
    return stamp.hash === computeStampHash(platform);
}

export function saveBridgeStamp(platform, bundleOutput) {
    const outputs = [
        bundleOutput,
        ...findFiles('**/*', { cwd: `${state.config.paths.build}/bridge`, nodir: true }),
    ];
    fs.writeFileSync(stampPath(platform), JSON.stringify({ hash: computeStampHash(platform), outputs }));
}
