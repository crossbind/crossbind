import fs from 'node:fs';
import getDependLibs from './getDependLibs.js';
import { ownPrebuilt, sourceArchiveName } from '../config/library.js';
import { languageLink as linkOfLanguages } from '../utils/languageInputs.js';

// The archives of a final link (wasm, Node-API addon, native executable or app host) and which of them must
// survive whole. keepFlag spells "keep this symbol" for the target's linker; a native executable
// binds nothing, so it links no bridge. An app host's bridges compile against another JSI, in an archive of their own.
export default function getLinkInputs(config, target, { keepFlag, withBridge = true, bridge = 'Bridge' }) {
    const buildType = target.buildType === 'release' ? 'Release' : 'Debug';
    const { build } = config.paths;
    const { name } = config.general;

    // buildLib's cache is keyed on the project's own prebuilt folder; after a clean of the build tree
    // the build-dir copy can be gone while that one is still valid — link it then.
    // An Xcode build (iOS) leaves its archive in the install tree alone.
    const builtLib = (prefix, archive = name) => [
        `${build}/${prefix}-${buildType}/${target.path}/lib${archive}.a`,
        `${build}/${prefix}-${buildType}/prebuilt/${target.path}/lib/lib${archive}.a`,
    ];
    const own = sourceArchiveName(config, target);
    const sourceLibCandidates = [...builtLib('Source', own), `${ownPrebuilt(config)}/${target.path}/lib/lib${own}.a`];
    const bridgeLibCandidates = builtLib(bridge);
    const depends = config.dependencyParameters.getCmakeDepends(target);
    // The app's own code of a language, as Rust's single super staticlib, goes ahead of the project archive.
    const languageLink = linkOfLanguages(target, { config, depends });
    const libs = [
        ...getDependLibs(config, target),
        ...languageLink.archives,
        sourceLibCandidates.find((lib) => fs.existsSync(lib)) ?? sourceLibCandidates[0],
        ...(withBridge ? [bridgeLibCandidates.find((lib) => fs.existsSync(lib)) ?? bridgeLibCandidates[0]] : []),
    ];

    // By default only the Bridge archive is kept whole (see linkLayout.js) so the linker
    // dead-code-eliminates everything unreferenced. Two escape hatches, both
    // `export.wholeArchive: true`: on the APP it restores the legacy layout (every archive
    // wholesale); on a LIBRARY's own config it keeps that library's archives whole in every
    // consumer link (for members that self-register from static initializers). A language's archives load whole where
    // its role says so.
    const wholeArchiveAll = config.export.wholeArchive === true;
    const wholeArchiveNames = new Set(languageLink.whole);
    depends.forEach((dep) => {
        if (dep.export.wholeArchive === true) {
            (dep.export.libName || []).forEach((libName) => wholeArchiveNames.add(libName));
        }
    });
    return {
        libs, wholeArchiveAll, wholeArchiveNames, keepFlags: languageLink.keep.map(keepFlag), languageLink,
    };
}
