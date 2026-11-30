import fs from 'node:fs';
import getDependLibs from './getDependLibs.js';
import state from '../state/index.js';
import { languages } from '../utils/languages.js';
import { roleOf } from '../utils/languageRoles.js';

// What the languages of a link add to it, each as its role gives it, applied the same way by every final link: the app's
// own archives, archives to load whole, symbols to keep, the sources of their adapters, system libraries, flags of one
// linker and the stack their code expects. A language the link holds nothing of adds nothing.
function languageLinkOf(target, depends) {
    const parts = languages().map((language) => roleOf(language).link(target, { config: state.config, depends }))
        .filter(({ isPresent }) => isPresent);
    return {
        isPresent: parts.length > 0,
        archives: parts.flatMap(({ archives }) => archives),
        whole: parts.flatMap(({ whole }) => whole),
        keep: parts.flatMap(({ keep }) => keep),
        wasmFlags: parts.flatMap(({ wasmFlags }) => wasmFlags),
        stack: parts.map(({ stack }) => stack).find(Boolean) ?? null,
        sources: (kind) => parts.flatMap(({ sources }) => sources(kind)),
        systemLibs: parts.flatMap(({ systemLibs }) => systemLibs),
    };
}

// The archives of a final link (wasm, Node-API addon, native executable or app host) and which of them must
// survive whole. keepFlag spells "keep this symbol" for the target's linker; a native executable
// binds nothing, so it links no bridge. An app host's bridges compile against another JSI, in an archive of their own.
export default function getLinkInputs(target, { keepFlag, withBridge = true, bridge = 'Bridge' }) {
    const buildType = target.buildType === 'release' ? 'Release' : 'Debug';
    const { build, output } = state.config.paths;
    const { name } = state.config.general;

    // buildLib's cache is keyed on paths.output/prebuilt; after a cache clean the
    // build-dir copy can be gone while the output artifact is still valid — link it then.
    // An Xcode build (iOS) leaves its archive in the install tree alone.
    const builtLib = (prefix) => [
        `${build}/${prefix}-${buildType}/${target.path}/lib${name}.a`,
        `${build}/${prefix}-${buildType}/prebuilt/${target.path}/lib/lib${name}.a`,
    ];
    const sourceLibCandidates = [...builtLib('Source'), `${output}/prebuilt/${target.path}/lib/lib${name}.a`];
    const bridgeLibCandidates = builtLib(bridge);
    const depends = state.config.dependencyParameters.getCmakeDepends(target);
    // The app's own code of a language, as Rust's single super staticlib, goes ahead of the project archive.
    const languageLink = languageLinkOf(target, depends);
    const libs = [
        ...getDependLibs(target),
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
    const wholeArchiveAll = state.config.export.wholeArchive === true;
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
