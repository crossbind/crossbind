import upath from 'upath';
import services from './services.js';

export const HEADER = ['h', 'hpp', 'hxx', 'hh'];
export const MODULE = ['i'];
// What the project alone gives, of its own build: a library gives the rest, for its own headers.
const PROJECT_ONLY = ['ext', 'types', 'bindings'];

const declarations = (config) => config.declaredOptions?.cpp ?? [];
const folders = (dir, given, fallback) => (given ? given.map((folder) => upath.resolve(dir, folder)) : fallback);

// What crossbind.config.js's cpp({ ... }) gives, its folders from the project's: where its headers and SWIG modules
// are (its native folders unless it says), their endings, its types and the dependency headers it binds whole.
export function projectSettings(config = services().config) {
    const { dir = config.paths.project, options = {} } = declarations(config).find(({ isRoot }) => isRoot) ?? {};
    const { paths = {}, ext = {} } = options;
    return {
        ...options,
        header: folders(dir, paths.header, config.paths.native),
        module: folders(dir, paths.module, config.paths.native),
        ext: { header: ext.header ?? HEADER, module: ext.module ?? MODULE },
        types: options.types === true,
        bindings: options.bindings ?? {},
    };
}

// What a library's descriptor gives cpp for the library's own headers, by the library's name: where they are when it
// ships its sources (its native folders unless it says), and what SWIG needs to read them.
export function librarySettings(dependency, config = services().config) {
    const declared = declarations(config).find(({ isRoot, via }) => !isRoot && via === dependency.general?.extension);
    if (!declared) return { header: dependency.paths.native ?? [] };
    const own = Object.keys(declared.options).filter((key) => PROJECT_ONLY.includes(key) || (key === 'paths' && declared.options.paths.module));
    if (own.length > 0) {
        throw new Error(`crossbind: ${declared.via} gives cpp ${own.join(', ')}, which a project gives of its own build alone: a library gives where its headers are and what SWIG needs to read them.`);
    }
    return { ...declared.options, header: folders(declared.dir, declared.options.paths?.header, dependency.paths.native ?? []) };
}

// The settings of the project, or of one of its dependencies, for the headers each ships.
export const settingsOf = (config, project = services().config) => (config === project ? projectSettings(project) : librarySettings(config, project));
