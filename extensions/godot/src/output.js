// A Godot project: its facts are what its project settings and export preset say, and its app what Godot's editor exports.
import { assemble } from './export.js';
import { desktopFacts, macosFacts, macosSetIn } from './facts.js';
import { FOLDER, folderFiles } from './folder.js';
import { buildLibrary, CPP } from './native.js';
import { presetFor, projectOf } from './project.js';

export default function output({ presets } = {}) {
    return {
        runsOn: ({ platform, arch }) => platform === 'macos' || (['windows', 'linux'].includes(platform) && arch === 'x64'),
        // Use each platform's compiler for its library. The editor always runs on the host.
        image: ({ platform }) => platform === 'macos' ? null : undefined,
        // godot-cpp's generated headers and options reach the project's sources only in one CMake tree with them.
        compiles: true,
        inputs: ({ project }) => [CPP, `${project.root}/project.godot`],
        build: buildLibrary,
        // Once all of a run's builds are done: the folder Godot loads the libraries and crossbind's plugin from.
        into: { folder: FOLDER, files: (context) => folderFiles({ ...context, godot: projectOf(context.project.root).godot }) },
        forms: { macos: ['app'], windows: ['app'], linux: ['app'] },
        assemble: (context) => assemble(context, presets),
        product: {
            setIn: ({ platform }) => platform === 'macos' ? macosSetIn : {},
            facts: ({ project, platform, settings, needs, number, targets }) => (platform === 'macos' ? macosFacts : desktopFacts)({
                project: projectOf(project.root), preset: presetFor(project.root, platform, presets), settings, platform, name: project.name,
                archs: [...new Set(targets.map(({ arch }) => arch))], number, needs,
            }),
        },
    };
}
