import { languages } from './languages.js';
import { roleOf } from './languageRoles.js';
import { embindAbiAdapter } from './embindAbi.js';

// What the languages of a link add to it, each as its role gives it, applied the same way by every final link, crossbind's
// own and React Native's: the app's own archives, archives to load whole, symbols to keep, the sources of their adapters,
// system libraries, flags of one linker and the stack their code expects; and once, if any of them speaks it, the flat
// binding ABI's adapter. A language the link holds nothing of adds nothing.
export function languageLink(target, { config, depends }) {
    const present = languages().map((language) => ({ language, part: roleOf(language).link(target, { config, depends }) }))
        .filter(({ part }) => part.isPresent);
    const parts = present.map(({ part }) => part);
    const speaksAbi = present.some(({ language }) => language.abi !== undefined);
    return {
        isPresent: parts.length > 0,
        archives: parts.flatMap(({ archives }) => archives),
        whole: parts.flatMap(({ whole }) => whole),
        keep: parts.flatMap(({ keep }) => keep),
        wasmFlags: parts.flatMap(({ wasmFlags }) => wasmFlags),
        stack: parts.map(({ stack }) => stack).find(Boolean) ?? null,
        sources: (kind) => [...parts.flatMap(({ sources }) => sources(kind)), ...(speaksAbi ? [embindAbiAdapter(kind)] : [])],
        systemLibs: parts.flatMap(({ systemLibs }) => systemLibs),
    };
}

// The same for a final link another tool runs from the CMake project, as React Native's Gradle build does.
export const languageParams = ({ archives, keep }) => Object.entries({ LIBS: archives, KEEP: keep })
    .filter(([, values]) => values.length)
    .map(([name, values]) => `-DCROSSBIND_LANGUAGE_${name}=${values.join(';')}`);

// What a build outside crossbind's own steps stamps of the languages crossbind binds, as React Native's Xcode build does:
// the files a cached result of them is made from (the sources under `roots`, the files crossbind generated in `cache`,
// and with `runtime` their runtime's).
export const languageInputs = (options) => languages().flatMap((language) => language.inputs(options));
