import fs from 'node:fs';
import buildTypes from './buildTypes.js';
import bindImports from './bindImports.js';
import { boundHeaderSpecifiers, headerAliases, resolveBoundHeaders } from './boundHeaders.js';
import createBridgeFile from './createInterface.js';
import { parseCppSurface } from './cppDts.js';
import { findHeaderImportsIn } from './headerImports.js';
import { projectHeaders, projectModules } from './projectHeaders.js';
import { settingsOf } from './settings.js';
import collectCppSources from './sources.js';
import services, { connect } from './services.js';

// C and C++ headers as crossbind binds them: SWIG reads each into a bridge, a C++ source the Bridge lib of the module
// compiles, beside which it writes the names the bridge registers (.exports.json), the bridges of the headers its types
// come from (.deps) and the header it was made from (.source). Compiling C and C++ sources is crossbind's own.
export default function cppLanguage({ header, module }) {
    const isModule = (file) => module.some((ending) => file.endsWith(`.${ending}`));
    return {
        name: 'cpp',
        sourcesOf: (options) => ({ cmake: options?.paths?.cmake, extensions: options?.ext?.source }),
        files: [...header, ...module],
        schemes: [],
        connect,
        kindOf: (file) => (isModule(file) ? 'module' : 'header'),
        bind: createBridgeFile,
        // The project's own headers, and the dependency headers its config binds whole, which every native build binds.
        projectFiles: projectHeaders,
        boundFiles: (targets) => resolveBoundHeaders(boundHeaderSpecifiers(services().config), targets, services().getDependFilePath),
        bindImports,
        // Which names the app imports from which header, as those decide what a header binds.
        importedNames: (projectDir) => findHeaderImportsIn(projectDir, header),
        packageTypes: buildTypes,
        // The classes a header declares and the names its macros give the functions it binds, for a module's types.
        classes: (file) => (isModule(file) ? [] : parseCppSurface(fs.readFileSync(file, 'utf8'), () => {}).classes),
        aliases: (file, names) => headerAliases(fs.readFileSync(file, 'utf8'), names),
        // The folder of a package's prebuilt each file ships in: its headers under include, its SWIG modules under swig.
        prebuiltDir: (file) => (isModule(file) ? 'swig' : 'include'),
        // Where a config's headers are, the project's or a dependency's, which crossbind's C and C++ build includes.
        headers: (config, project) => ({ dirs: settingsOf(config, project).header, endings: header }),
        shippedFiles: projectModules,
        inputs: ({ roots = [] } = {}) => collectCppSources(roots),
        // Bridges reach no link as an archive: the Bridge lib compiles them.
        surface: () => [],
        link: () => ({ isPresent: false }),
    };
}
