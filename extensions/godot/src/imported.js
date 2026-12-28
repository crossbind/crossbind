import path from 'node:path';
import { OWN_ADB, programFor } from './editor.js';
import { extensionsOf, filesOf, ignoreFolders, listedExtensions, needsRecovery, projectOf } from './project.js';

// P7 of the design: a project whose GDExtensions Godot has not listed yet is first imported in recovery mode.
export function importProject({ program, run, project, files }) {
    const env = OWN_ADB;
    if (needsRecovery(extensionsOf(files), listedExtensions(project))) run([program, '--headless', '--recovery-mode', '--path', project.root, '--import'], { env });
    run([program, '--headless', '--path', project.root, '--import'], { env });
}

// Godot's program, with the project imported, for another extension's command that runs the project as it is.
export default function importedProject({ settings, run, project: { root }, outDir }) {
    ignoreFolders(root, [path.join(root, 'node_modules'), path.resolve(root, outDir)]);
    const project = projectOf(root);
    const { program } = programFor({ settings, run, project });
    importProject({ program, run, project, files: filesOf(project) });
    return program;
}
