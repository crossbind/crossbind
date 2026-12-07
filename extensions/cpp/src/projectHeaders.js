import services from './services.js';
import { projectSettings } from './settings.js';

// The files of a list that are C++'s to bind: a language the project lists may take an ending of C++'s, as .h.
export const ownFiles = (files) => files.filter((file) => services().languageOfFile(file) === 'cpp');

// The project's own headers, which every build binds: each .h under its header folders.
export function projectHeaders() {
    const { findFiles } = services();
    return ownFiles(projectSettings().header.flatMap((headerPath) => findFiles('**/*.h', { cwd: headerPath })));
}

// The project's own SWIG modules, which a library it builds ships in its prebuilt for the projects that link it.
export function projectModules() {
    const { findFiles } = services();
    const { ext, module } = projectSettings();
    const pattern = ext.module.length === 1 ? `**/*.${ext.module[0]}` : `**/*.{${ext.module.join(',')}}`;
    return [...new Set(module.flatMap((dir) => findFiles(pattern, { cwd: dir })))];
}
