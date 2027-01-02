import { installedBindingFlagsChanged } from './libraryFlags.js';
import { archiveOf, checkArchive, ownPrebuilt } from '../config/library.js';
import fs from 'node:fs';
import createLib from './createLib.js';
import { isNativeSourceNewerThan } from './isSourceNewer.js';
import { getBuildTargets } from './target.js';
import { languageOfPackage, languages, withPackageConfig } from '../utils/languages.js';
import { getContentHash, getFilesFingerprint } from '../utils/hash.js';
import { roleOf } from '../utils/languageRoles.js';
import logger from '../utils/logger.js';
import { getSourceFingerprint, isSourceFingerprintStale, staleTargetDirectories, writeSourceFingerprint } from '../utils/sourceFingerprint.js';
import relocatePrebuilt from '../utils/relocatePrebuilt.js';
import replaceBasePathForDocker, { DOCKER_BASE } from '../utils/replaceBasePathForDocker.js';
import { nativeSourceDirs, writeNativeSourceStamp } from '../utils/nativeSourceStamp.js';

export default function buildLib(config, targetParams, options = {}) {
    return withPackageConfig(config, () => buildArchives(config, targetParams, options));
}

// Include the empty list too. An older dependency build may have staged the consumer's
// files, and a renamed or removed module must disappear from the installed tree.
function shippedFiles(config) {
    const shipped = languages().flatMap(language => language.shippedFiles().map(file => ({ file, dir: language.prebuiltDir(file) })));
    return { shipped, filesKey: config.library && getFilesFingerprint(shipped.map(item => item.file)) };
}

function archiveState(config, target, recipe, filesKey) {
    const language = languageOfPackage(config);
    const libdir = `${ownPrebuilt(config)}/${target.path}`;
    const source = recipe?.key ?? getSourceFingerprint(config, target);
    const sourceFingerprint = filesKey ? getContentHash(`${source}:${filesKey}`) : source;
    const sourceChanged = isSourceFingerprintStale(libdir, sourceFingerprint);
    const nativeChanged = isNativeSourceNewerThan(config, `${libdir}/lib`);
    // A language's package re-enters the build unconditionally: its build is the incremental cache, and the
    // existence-only skip would keep serving a stale staged staticlib after source edits.
    const isFresh = !(language || sourceChanged || nativeChanged || !fs.existsSync(`${libdir}/lib`)
        || installedBindingFlagsChanged(config, target, libdir));
    return { language, libdir, sourceFingerprint, sourceChanged, nativeChanged, isFresh };
}

// Whether a build would keep the archives a recipe's target has.
export function isArchiveFresh(config, target, recipe) {
    return withPackageConfig(config, () => archiveState(config, target, recipe, shippedFiles(config).filesKey).isFresh);
}

function buildArchives(config, targetParams, options) {
    let isChanged = false;
    const root = ownPrebuilt(config);
    const matches = getBuildTargets(config, targetParams);
    const requested = options.forHost ? matches.map(target => ({ ...target, forHost: true })) : matches;
    const targets = config.library ? [...new Map(requested.map(target => [target.path, target])).values()] : requested;
    if (targets.length === 0) {
        console.error('No targets found for the given parameters.', targetParams);
        throw new Error('No targets found for the given parameters.');
    }

    const { shipped, filesKey } = shippedFiles(config);
    const rebuilt = new Set();
    targets.forEach((target) => {
        const recipe = options.plans?.get(target.path);
        const {
            language, libdir, sourceFingerprint, sourceChanged, nativeChanged, isFresh,
        } = archiveState(config, target, recipe, filesKey);
        if (!isFresh) {
            if (sourceChanged) {
                for (const stale of staleTargetDirectories({
                    buildPath: config.paths.build,
                    prebuiltPath: root,
                    targetPath: target.path,
                })) fs.rmSync(stale, { recursive: true, force: true });
            }
            // createLib caches on existence too, so re-entering is not enough: a stale stamp means
            // the lib on disk came from a different upstream release, and a newer native source means
            // it predates an edit; either way it has to be rebuilt.
            const force = sourceChanged || (nativeChanged && !rebuilt.has(target.path));
            if (createLib(config, target, 'Source', { buildSource: true, ...(recipe && { recipe }), force })) rebuilt.add(target.path);

            for (const { file, dir } of shipped) {
                fs.mkdirSync(`${libdir}/${dir}`, { recursive: true });
                fs.copyFileSync(file, `${libdir}/${dir}/${file.split('/').at(-1)}`);
            }
            writeSourceFingerprint(libdir, sourceFingerprint);
            if (language) roleOf(language).stampPrebuilt(libdir, target);
            isChanged = true;
        } else {
            logger.cachedStep(target, 'lib');
        }
    });

    // Another target's staging tree still contains build-machine paths. Keep its relocated output intact.
    if (isChanged) targets.forEach((target) => {
        const source = installPrefixOf(config, target);
        if (fs.existsSync(source)) fs.cpSync(source, `${root}/${target.path}`, { recursive: true, dereference: true });
        writeNativeSourceStamp(`${root}/${target.path}/lib`, nativeSourceDirs(config));
    });
    // Cached trees too, so a rebuild fixes a prebuilt made before relocation existed.
    targets.forEach(relocateTargetPrebuilt.bind(null, config));

    if (config.library) targets.forEach(target => checkArchive(config, target));

    if (fs.existsSync(`${root}`)) {
        // A partial build (e.g. `crossbind build -p wasm`) must not clobber the other platforms'
        // entries: consumers resolve this CMakeLists for ios/android too, and a target missing
        // from the list silently drops the dependency's include dirs and libs. Advertise every
        // target already present in dist alongside the ones just built.
        const distTargets = fs.readdirSync(`${root}`, { withFileTypes: true })
            .filter((e) => e.isDirectory() && fs.existsSync(`${root}/${e.name}/lib`))
            .map((e) => e.name);
        const hostTargets = [...new Set([...distTargets, ...targets.map((t) => t.path)])];
        const declaredFiles = config.library ? hostTargets.flatMap(host => {
            const target = config.targets.find(item => item.path === host);
            if (!target) return [];
            const names = Object.values(archiveOf(config, target).libs).map(file => file.split('/').at(-1));
            return [`    set(CROSSBIND_FILES_${host} "${names.join(';')}")\n`];
        }).join('') : '';
        const template = config.library ? 'library' : 'dist';
        const distCmakeContent = fs.readFileSync(`${config.paths.cli}/assets/cmake/${template}.cmake`, { encoding: 'utf8', flag: 'r' })
            .replace('___PROJECT_FILES___', () => declaredFiles.trimEnd())
            .replace('___PROJECT_NAME___', config.general.name)
            .replace('___PROJECT_HOST___', hostTargets.join(';'))
            .replace('___PROJECT_LIBS___', config.export.libName.join(';'))
            .replace('___PROJECT_WHOLE_ARCHIVE___', (() => {
                const packageLanguage = languageOfPackage(config);
                if (!packageLanguage) return '';
                return roleOf(packageLanguage).linkMode(config) === 'force' ? 'FORCE' : 'KEEP';
            })());
        fs.writeFileSync(`${root}/CMakeLists.txt`, distCmakeContent);
    }
}

function installPrefixOf(config, target) {
    return `${config.paths.build}/Source-${target.buildType === 'release' ? 'Release' : 'Debug'}/prebuilt/${target.path}`;
}

function relocateTargetPrebuilt(config, target) {
    const { base } = config.paths;
    const prefixDir = `${ownPrebuilt(config)}/${target.path}`;
    if (!fs.existsSync(prefixDir)) return;
    const installPrefix = installPrefixOf(config, target);
    relocatePrebuilt(prefixDir, {
        installPrefixes: [installPrefix, replaceBasePathForDocker(installPrefix, base)],
        buildBases: [base, DOCKER_BASE],
    });
}
