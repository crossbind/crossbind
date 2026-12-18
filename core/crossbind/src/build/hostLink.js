import getLinkInputs from '../actions/getLinkInputs.js';
import getData from '../actions/getData.js';
import { buildLinkLibArgs } from '../utils/linkLayout.js';

// The app host's link, whose bridges come from an archive of their own.
export function linkInputs(config, target, { bridge, isMachO }) {
    const {
        libs, wholeArchiveAll, wholeArchiveNames, keepFlags, languageLink,
    } = getLinkInputs(config, target, {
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
        ...getData(config, 'linkFlags', target),
        ...languageLink.systemLibs,
    ];
    // The host runs embind-jsi, so a language's packages bind through the adapter React Native links.
    const extraSources = languageLink.sources('native');
    return { libs, linkArgs, extraSources };
}
