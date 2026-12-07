import conan from '../../../extensions/conan/crossbind.extension.js';
import { getFilledConfig } from '../src/state/loadConfig.js';
import { listedExtension } from '../src/utils/appExtensions.js';

// conan as a project lists it, its folder under the project's base, as the graph hands it on: without what it declares,
// the extensions it brings and the platforms it builds.
export function listedConan(base) {
    const { packages, combine, platforms, extensions, ...listed } = conan();
    return { ...listed, root: base };
}

// conan as a project's package source, checked as a listed extension is.
export const conanSource = (base) => listedExtension(listedConan(base), 'extensions[0]', base);

// A project that lists conan, to which its graph declares `declared`, beside what else it declares.
export const conanProject = (config, conanPackages, declared = {}) => getFilledConfig(
    { ...config, extensions: [listedConan(config.paths.project), ...(config.extensions ?? [])] },
    { isDepend: false, declared: { conan: conanPackages, ...declared } },
);
