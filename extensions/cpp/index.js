import { bridgeToolsDoctor } from './src/bridgeTools.js';
import cppLanguage from './src/language.js';
import { HEADER, MODULE } from './src/settings.js';

const KEYS = ['headerDir', 'moduleDir', 'paths', 'ext', 'types', 'bindings', 'publicHeaders', 'headerPrelude', 'ignoredDeclarations', 'swigPreamble', 'swigInlineIncludes'];

function folders(key, value) {
    const names = Array.isArray(value) ? value : [value];
    if (!names.length || names.some(name => typeof name !== 'string' || !name)) {
        throw new Error(`crossbind: cpp's ${key} needs a folder or a list of folders.`);
    }
    return names;
}

// C and C++ headers as crossbind binds them, through SWIG, and the SWIG modules beside them. A project with headers of
// its own lists it, with where they are and what it binds whole; a library that ships headers brings it with what SWIG
// needs to read them, as cpp({ headerPrelude }) does, which applies to that library's headers alone.
export default function cpp(options = {}) {
    const unknown = Object.keys(options ?? {}).find((key) => !KEYS.includes(key));
    if (unknown !== undefined) throw new Error(`crossbind: cpp takes ${KEYS.join(', ')}, not '${unknown}'.`);
    if (![undefined, true, false].includes(options?.types)) throw new Error(`crossbind: cpp's types must be true or false (got '${options.types}').`);
    const { header = HEADER, module = MODULE } = options?.ext ?? {};
    const { headerDir, moduleDir, paths = {}, ...rest } = options;
    if (options.paths !== undefined && (!paths || Object.keys(paths).length !== 1 || typeof paths.cmake !== 'string' || !paths.cmake.trim())) {
        throw new Error('crossbind: cpp paths takes only cmake. Use headerDir and moduleDir for headers and modules.');
    }
    const directories = { ...paths };
    if (headerDir !== undefined) directories.header = folders('headerDir', headerDir);
    if (moduleDir !== undefined) directories.module = folders('moduleDir', moduleDir);
    if (Object.keys(directories).length) rest.paths = directories;
    return {
        name: 'cpp',
        contract: 13,
        root: import.meta.dirname,
        language: cppLanguage({ header, module }),
        doctor: () => bridgeToolsDoctor(),
        ...(Object.keys(rest).length ? { options: rest } : {}),
    };
}
