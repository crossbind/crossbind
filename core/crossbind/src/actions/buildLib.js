import { archiveOf, checkArchive } from '../config/library.js';
import fs from 'node:fs';
import createLib from './createLib.js';
import { isNativeSourceNewerThan } from './isSourceNewer.js';
import { getBuildTargets } from './target.js';
import state from '../state/index.js';
import { languageOfPackage, languages } from '../utils/languages.js';
import { roleOf } from '../utils/languageRoles.js';
import logger from '../utils/logger.js';
import { getSourceFingerprint, isSourceFingerprintStale, staleTargetDirectories, writeSourceFingerprint } from '../utils/sourceFingerprint.js';
import relocatePrebuilt from '../utils/relocatePrebuilt.js';
import replaceBasePathForDocker, { DOCKER_BASE } from '../utils/replaceBasePathForDocker.js';
import { nativeSourceDirs, writeNativeSourceStamp } from '../utils/nativeSourceStamp.js';

export default function buildLib(targetParams, options = {}) {
    let isChanged = false;
    const requested = getBuildTargets(targetParams);
    const targets = state.config.library ? [...new Map(requested.map(target => [target.path, target])).values()] : requested;
    if (targets.length === 0) {
        console.error('No targets found for the given parameters.', targetParams);
        throw new Error('No targets found for the given parameters.');
    }

    targets.forEach((target) => {
        // A language's package re-enters the build unconditionally: its build is the incremental cache, and the
        // existence-only skip below would keep serving a stale staged staticlib after source edits.
        const language = languageOfPackage(state.config);
        const libdir = `${state.config.paths.output}/prebuilt/${target.path}`;
        const recipe = options.plans?.get(target.path);
        const sourceFingerprint = recipe?.key ?? getSourceFingerprint(state.config, target);
        const sourceChanged = isSourceFingerprintStale(libdir, sourceFingerprint);
        const nativeChanged = isNativeSourceNewerThan(`${libdir}/lib`);
        if (language || sourceChanged || nativeChanged || !fs.existsSync(`${libdir}/lib`)) {
            if (sourceChanged) {
                for (const stale of staleTargetDirectories({
                    buildPath: state.config.paths.build,
                    outputPath: state.config.paths.output,
                    targetPath: target.path,
                })) fs.rmSync(stale, { recursive: true, force: true });
            }
            // createLib caches on existence too, so re-entering is not enough: a stale stamp means
            // the lib on disk came from a different upstream release, and a newer native source means
            // it predates an edit; either way it has to be rebuilt.
            createLib(target, 'Source', { buildSource: true, ...(recipe && { recipe }), force: sourceChanged || nativeChanged });

            // What a language ships of the library beside its build, as C++'s SWIG modules, each in the folder of the
            // prebuilt its language says.
            languages().forEach((shipping) => shipping.shippedFiles().forEach((file) => {
                const dir = `${state.config.paths.output}/prebuilt/${target.path}/${shipping.prebuiltDir(file)}`;
                fs.mkdirSync(dir, { recursive: true });
                fs.copyFileSync(file, `${dir}/${file.split('/').at(-1)}`);
            }));
            writeSourceFingerprint(libdir, sourceFingerprint);
            if (language) roleOf(language).stampPrebuilt(libdir, target);
            isChanged = true;
        } else {
            logger.cachedStep(target, 'lib');
        }
    });

    // Another target's staging tree still contains build-machine paths. Keep its relocated output intact.
    if (isChanged) targets.forEach((target) => {
        const source = installPrefixOf(target);
        if (fs.existsSync(source)) fs.cpSync(source, `${state.config.paths.output}/prebuilt/${target.path}`, { recursive: true, dereference: true });
        writeNativeSourceStamp(`${state.config.paths.output}/prebuilt/${target.path}/lib`, nativeSourceDirs(state.config));
    });
    // Cached trees too, so a rebuild fixes a prebuilt made before relocation existed.
    targets.forEach(relocateTargetPrebuilt);

    if (state.config.library) targets.forEach(target => checkArchive(state.config, target));

    if (fs.existsSync(`${state.config.paths.output}/prebuilt`)) {
        // A partial build (e.g. `crossbind build -p wasm`) must not clobber the other platforms'
        // entries: consumers resolve this CMakeLists for ios/android too, and a target missing
        // from the list silently drops the dependency's include dirs and libs. Advertise every
        // target already present in dist alongside the ones just built.
        const distTargets = fs.readdirSync(`${state.config.paths.output}/prebuilt`, { withFileTypes: true })
            .filter((e) => e.isDirectory() && fs.existsSync(`${state.config.paths.output}/prebuilt/${e.name}/lib`))
            .map((e) => e.name);
        const hostTargets = [...new Set([...distTargets, ...targets.map((t) => t.path)])];
        const declaredFiles = state.config.library ? hostTargets.flatMap(host => {
            const target = state.targets.find(item => item.path === host);
            if (!target) return [];
            const names = Object.values(archiveOf(state.config, target).libs).map(file => file.split('/').at(-1));
            return [`    set(CROSSBIND_FILES_${host} "${names.join(';')}")\n`];
        }).join('') : '';
        const template = state.config.library ? 'library' : 'dist';
        const distCmakeContent = fs.readFileSync(`${state.config.paths.cli}/assets/cmake/${template}.cmake`, { encoding: 'utf8', flag: 'r' })
            .replace('___PROJECT_FILES___', () => declaredFiles.trimEnd())
            .replace('___PROJECT_NAME___', state.config.general.name)
            .replace('___PROJECT_HOST___', hostTargets.join(';'))
            .replace('___PROJECT_LIBS___', state.config.export.libName.join(';'))
            .replace('___PROJECT_WHOLE_ARCHIVE___', (() => {
                const packageLanguage = languageOfPackage(state.config);
                if (!packageLanguage) return '';
                return roleOf(packageLanguage).linkMode(state.config) === 'force' ? 'FORCE' : 'KEEP';
            })());
        fs.writeFileSync(`${state.config.paths.output}/prebuilt/CMakeLists.txt`, distCmakeContent);
    }
}

function installPrefixOf(target) {
    return `${state.config.paths.build}/Source-${target.buildType === 'release' ? 'Release' : 'Debug'}/prebuilt/${target.path}`;
}

function relocateTargetPrebuilt(target) {
    const { base, output } = state.config.paths;
    const prefixDir = `${output}/prebuilt/${target.path}`;
    if (!fs.existsSync(prefixDir)) return;
    const installPrefix = installPrefixOf(target);
    relocatePrebuilt(prefixDir, {
        installPrefixes: [installPrefix, replaceBasePathForDocker(installPrefix, base)],
        buildBases: [base, DOCKER_BASE],
    });
}
