import { compilerKey } from '../config/platforms.js';
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { rollup } from 'rollup';
import { nodeResolve } from '@rollup/plugin-node-resolve';
import commonjs from '@rollup/plugin-commonjs';
import virtual from '@rollup/plugin-virtual';
import run from './run.js';
import getLinkInputs from './getLinkInputs.js';
import getData from './getData.js';
import getEnv from './getEnv.js';
import resetCMakeCacheForSource from '../utils/resetCMakeCacheForSource.js';
import { suppressNodeBuiltinWarnings } from './buildJs.js';
import state from '../state/index.js';
import { packageStepSkip } from '../utils/languages.js';
import logger from '../utils/logger.js';
import { getContentHash, getFilesFingerprint } from '../utils/hash.js';
import { buildLinkLibArgs } from '../utils/linkLayout.js';
import { EMBIND_ABI_DIR } from '../utils/embindAbi.js';
import resolveEmbindNapiRoot, { resolveEmbindJsiRoot } from '../utils/resolveEmbindNapi.js';
import scopedEmbind from '../utils/scopedEmbind.js';
import copyNativeNotices from './nativeNotices.js';

const cpuCount = Math.max(1, os.cpus().length - 1);

// What a build's output, a package's own packages and a repository's history hold, which no build reads.
const UNREAD_FOLDERS = ['.crossbind', 'node_modules', '.git'];

// The files under these folders a build reads, a link that leads nowhere left out. The folders no build reads stay
// unopened: a package's own packages may link back to the folder that holds them, and a walk through them never ends.
export function filesUnder(dirs) {
    return dirs.flatMap((dir) => (fs.existsSync(dir) ? readFiles(dir).map((file) => `${dir}/${file}`) : []));
}

function readFiles(dir, folder = '') {
    return fs.readdirSync(path.join(dir, folder))
        .filter((name) => !UNREAD_FOLDERS.includes(name))
        .flatMap((name) => {
            const file = path.join(folder, name);
            const stats = fs.statSync(path.join(dir, file), { throwIfNoEntry: false });
            if (stats?.isDirectory()) return readFiles(dir, file);
            return stats?.isFile() ? [file] : [];
        });
}

// The addon's link, and an app host's, whose bridges come from an archive of their own.
export function linkInputs(target, { bridge } = {}) {
    const isMachO = ['darwin', 'ios'].includes(target.platform);
    const {
        libs, wholeArchiveAll, wholeArchiveNames, keepFlags, languageLink,
    } = getLinkInputs(target, {
        // The linker loads the archive member that defines a -u symbol; Mach-O prefixes C names with _.
        keepFlag: (symbol) => `-Wl,-u,${isMachO ? '_' : ''}${symbol}`,
        bridge,
    });
    // The app's own code of a language goes first: what a package's kept member needs from the language's runtime, as
    // Rust's std and rustc's allocator shims, is then already the app's, and the package's own copies stay in its
    // archive instead of defining them twice.
    const { archives } = languageLink;
    const ordered = [...archives, ...libs.filter((lib) => !archives.includes(lib))];
    const linkArgs = [
        ...buildLinkLibArgs(ordered, { wholeArchiveAll, wholeArchiveNames, forceLoad: isMachO }),
        ...keepFlags,
        // The system libraries the archives need, declared by the packages that bring them in.
        ...(getData('binary', target)?.addonFlags ?? []),
        ...languageLink.systemLibs,
    ];
    // The addon runs embind-jsi, so a language's packages bind through the adapter React Native links.
    const extraSources = languageLink.sources('native');
    return { libs, linkArgs, extraSources };
}

// A package publishes its addons in <package>-<platform>-<arch> by listing them as optional
// dependencies, which is also how npm learns to install only the one for its machine.
function listsAddonPackage(target) {
    const { name, optionalDependencies = {} } = state.config.package ?? {};
    return Boolean(name) && Object.hasOwn(optionalDependencies, `${name}-${target.platform}-${target.arch}`);
}

function addonPackagePattern(served) {
    return served.some(listsAddonPackage) ? `${state.config.package.name}-{platform}-{arch}` : null;
}

// Each of those packages links its own addon, so a package that lists any links none. The ones it lists are
// the platforms it publishes for.
export function addonsInPackages() {
    return state.targets.some(listsAddonPackage);
}

// One loader serves every addon of a build type, so each addon's env is keyed the way the loader
// looks it up at runtime rather than taken from whichever arch happened to build last. With its addons in
// packages, it knows the addons the package publishes.
export function nodeLoaderConfig(target) {
    const served = state.targets.filter((t) => t.addonPattern && t.jsName === target.jsName);
    const addonPackage = addonPackagePattern(served);
    const loaded = addonPackage ? served.filter(listsAddonPackage) : served;
    return {
        env: Object.fromEntries(loaded.map((t) => [`${t.platform}-${t.arch}`, getEnv(t)])),
        general: { name: state.config.general.name },
        paths: { addon: target.addonPattern, ...(addonPackage ? { addonPackage } : {}) },
    };
}

// The loader hands the addon dist/data by default, as the wasm build does. A relinked addon may come
// from updated dependencies, so its data is copied again rather than kept.
export function publishNodeData(target, { refresh }) {
    // Browser and edge embed their own data. They may share this output folder with Node.
    if (target.platform === 'wasm' && target.runtimeEnv !== 'node') return;
    Object.entries(getData('data', target)).forEach(([source, name]) => {
        const root = path.resolve(state.config.paths.output, 'data');
        const published = path.join(root, name);
        if (published !== root && !published.startsWith(root + path.sep)) throw new Error(`crossbind: data destination ${name} is outside the data folder.`);
        if (!fs.existsSync(source) || (!refresh && fs.existsSync(published))) {
            return;
        }
        fs.rmSync(published, { recursive: true, force: true });
        fs.cpSync(source, published, { recursive: true });
    });
}

async function bundleLoader(target, napiRoot, loaderConfig) {
    const systemConfig = `export default ${JSON.stringify(loaderConfig)};`;
    const bundle = await rollup({
        input: `${napiRoot}/js/loader.js`,
        plugins: [
            virtual({ 'crossbind/systemConfig': systemConfig }), scopedEmbind(`${resolveEmbindJsiRoot()}/js/embind.js`), nodeResolve(), commonjs(),
        ],
        onwarn: suppressNodeBuiltinWarnings,
    });
    await bundle.write({ file: `${state.config.paths.build}/${target.jsName}`, format: 'cjs', exports: 'default' });
    await bundle.close();
}

// The loader alone, for a package whose platform packages link its addons.
export function bundleNodeLoader(target) {
    return bundleLoader(target, resolveEmbindNapiRoot(), nodeLoaderConfig(target));
}

// Links one Node-API addon from the project's archives and bundles the loader that picks the
// addon matching the running process.
export default async function buildNode(target, options = {}) {
    if (target.platform === 'darwin' && process.platform !== 'darwin') {
        logger.info(`[${target.path}] addon skipped (macOS addons build on a macOS host)`);
        return false;
    }
    const staticlibSkip = packageStepSkip(state.config, target, 'addon');
    if (staticlibSkip) {
        logger.info(staticlibSkip);
        return false;
    }

    const buildType = target.buildType === 'release' ? 'Release' : 'Debug';
    const { build } = state.config.paths;
    const napiRoot = resolveEmbindNapiRoot();
    const jsiRoot = resolveEmbindJsiRoot();
    const { libs, linkArgs, extraSources } = linkInputs(target);
    const loaderConfig = nodeLoaderConfig(target);

    const fingerprintFile = `${build}/${target.addonName}.fingerprint`;
    const fingerprint = getContentHash(JSON.stringify({
        compiler: state.config.channels ? compilerKey(state.config, target) : undefined,
        builder: getFilesFingerprint([fileURLToPath(import.meta.url)]),
        linkArgs,
        libs: libs.map((lib) => {
            const stat = fs.existsSync(lib) ? fs.statSync(lib) : null;
            return { lib, size: stat ? stat.size : null, mtimeMs: stat ? stat.mtimeMs : null };
        }),
        loaderConfig,
        // The flat ABI's folder too: its adapter, a source of the link, includes its header.
        runtime: getFilesFingerprint(filesUnder([
            `${napiRoot}/cpp`, `${napiRoot}/js`, `${napiRoot}/third_party`, `${jsiRoot}/cpp/src`, `${jsiRoot}/js`, EMBIND_ABI_DIR,
        ])),
        extraSources: getFilesFingerprint(extraSources),
    }));
    const isLinkChanged = !fs.existsSync(fingerprintFile)
        || fs.readFileSync(fingerprintFile, { encoding: 'utf8' }) !== fingerprint;
    if (!options.force && !isLinkChanged
        && fs.existsSync(`${build}/${target.addonName}`) && fs.existsSync(`${build}/${target.jsName}`)) {
        logger.cachedStep(target, 'addon');
        return false;
    }

    const platformPrefix = `Node-${buildType}`;
    logger.startStep(target, 'addon');
    resetCMakeCacheForSource(`${build}/${platformPrefix}/${target.path}`, `${napiRoot}/cpp`, target);
    run(null, [
        'cmake', `${napiRoot}/cpp`,
        `-DCMAKE_BUILD_TYPE=${buildType}`,
        `-DCROSSBIND_ADDON_FILE=${target.addonName}`,
        `-DCROSSBIND_JSI_ROOT=${jsiRoot}`,
        `-DCROSSBIND_EXTRA_SOURCES=${extraSources.join(';')}`,
        `-DCROSSBIND_LINK_ARGS=${linkArgs.join(';')}`,
        `-DCROSSBIND_LINK_DEPENDS=${libs.join(';')}`,
    ], platformPrefix, target);
    run(null, ['cmake', '--build', '.', '-j', String(cpuCount)], platformPrefix, target, { exclusive: true });
    copyNativeNotices(target);
    fs.copyFileSync(`${build}/${platformPrefix}/${target.path}/${target.addonName}`, `${build}/${target.addonName}`);
    logger.doneStep(target, 'addon');

    logger.startStep(target, 'js');
    await bundleLoader(target, napiRoot, loaderConfig);
    logger.doneStep(target, 'js');

    fs.writeFileSync(fingerprintFile, fingerprint);
    return true;
}
