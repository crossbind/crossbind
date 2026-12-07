import { bridgeToolsDoctor } from './src/bridgeTools.js';
import cppLanguage from './src/language.js';
import { HEADER, MODULE } from './src/settings.js';

const KEYS = ['paths', 'ext', 'types', 'bindings', 'publicHeaders', 'headerPrelude', 'ignoredDeclarations', 'swigPreamble', 'swigInlineIncludes'];

// C and C++ headers as crossbind binds them, through SWIG, and the SWIG modules beside them. A project with headers of
// its own lists it, with where they are and what it binds whole; a library that ships headers brings it with what SWIG
// needs to read them, as cpp({ headerPrelude }) does, which applies to that library's headers alone.
export default function cpp(options) {
    const unknown = Object.keys(options ?? {}).find((key) => !KEYS.includes(key));
    if (unknown !== undefined) throw new Error(`crossbind: cpp takes ${KEYS.join(', ')}, not '${unknown}'.`);
    if (![undefined, true, false].includes(options?.types)) throw new Error(`crossbind: cpp's types must be true or false (got '${options.types}').`);
    const { header = HEADER, module = MODULE } = options?.ext ?? {};
    return {
        name: 'cpp',
        contract: 12,
        root: import.meta.dirname,
        language: cppLanguage({ header, module }),
        doctor: () => bridgeToolsDoctor(),
        ...(options === undefined ? {} : { options }),
    };
}
