// A Godot project: its facts are what its project settings and export preset say, and its app what Godot's editor exports.
import { assemble } from './export.js';
import { androidFacts, desktopFacts, macosFacts, macosSetIn } from './facts.js';
import { FOLDER, folderFiles } from './folder.js';
import { buildLibrary, CPP, profileOf } from './native.js';
import { presetFor, projectOf } from './project.js';

const factsFor = { macos: macosFacts, android: androidFacts, windows: desktopFacts, linux: desktopFacts };

export default function output({ presets, addonOnly = false, buildProfile } = {}) {
    if (typeof addonOnly !== 'boolean') throw new Error('crossbind: godot({ addonOnly }) takes a boolean.');
    if (buildProfile !== undefined && (typeof buildProfile !== 'string' || !buildProfile)) throw new Error("crossbind: godot({ buildProfile }) takes the path of a JSON file, as 'profile.json'.");
    const library = {
        runsOn: ({ platform, arch }) => platform === 'macos' || (['windows', 'linux'].includes(platform) && arch === 'x64')
            || (platform === 'android' && arch === 'arm64'),
        // Use each platform's compiler for its library. The editor always runs on the host.
        image: ({ platform }) => platform === 'macos' ? null : undefined,
        // godot-cpp's generated headers and options reach the project's sources only in one CMake tree with them.
        compiles: true,
        inputs: ({ project }) => [CPP, `${project.root}/project.godot`, ...(buildProfile ? [profileOf(project.root, buildProfile)] : [])],
        build: (context) => buildLibrary(context, buildProfile),
        // Once all of a run's builds are done: the folder Godot loads the libraries and crossbind's plugin from.
        into: { folder: FOLDER, files: (context) => folderFiles({ ...context, godot: projectOf(context.project.root).godot }) },
    };
    // A cross-exporting editor needs a debug library for its own machine, even without a preset for that machine.
    if (addonOnly) return { ...library, product: { facts: () => ({}) } };
    return {
        ...library,
        forms: { macos: ['app'], windows: ['app'], linux: ['app'], android: ['apk'] },
        assemble: (context) => assemble(context, presets),
        product: {
            setIn: ({ platform }) => platform === 'macos' ? macosSetIn : {},
            facts: ({ project, platform, settings, needs, number, targets }) => factsFor[platform]({
                project: projectOf(project.root), preset: presetFor(project.root, platform, presets), settings, platform, name: project.name,
                archs: [...new Set(targets.map(({ arch }) => arch))], number, needs,
            }),
        },
    };
}
