// A Godot project: its facts are what its project settings and export preset say, and its app what Godot's editor exports.
import { assemble } from './export.js';
import { macosFacts, macosSetIn } from './facts.js';
import { FOLDER, folderFiles } from './folder.js';
import { buildLibrary, CPP } from './native.js';
import { GODOT_PLATFORMS, presetFor, projectOf } from './project.js';

export default function output({ presets } = {}) {
    return {
        runsOn: ({ platform }) => Object.hasOwn(GODOT_PLATFORMS, platform),
        // Godot of this machine.
        image: () => null,
        // godot-cpp's generated headers and options reach the project's sources only in one CMake tree with them.
        compiles: true,
        inputs: () => [CPP],
        build: buildLibrary,
        // Once all of a run's builds are done: the folder Godot loads the libraries and crossbind's plugin from.
        into: { folder: FOLDER, files: (context) => folderFiles({ ...context, godot: projectOf(context.project.root).godot }) },
        forms: { macos: ['app'] },
        assemble: (context) => assemble(context, presets),
        product: {
            setIn: () => macosSetIn,
            facts: ({ project, platform, settings, needs, number, targets }) => macosFacts({
                project: projectOf(project.root), preset: presetFor(project.root, platform, presets), settings,
                archs: [...new Set(targets.map(({ arch }) => arch))], number, needs,
            }),
        },
    };
}
