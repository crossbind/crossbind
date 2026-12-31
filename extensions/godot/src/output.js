// A Godot project: its facts are what its project settings and export preset say, and its app what Godot's editor exports.
import { askForKey } from '@crossbind/extension-android-key/signing';
import { assembleAndroid, androidFacts, androidSetIn } from './android.js';
import { assemble } from './export.js';
import { assembleIos, iosFacts, iosSetIn } from './ios.js';
import { androidFacts as exportFacts, androidSetIn as exportSetIn, desktopArch, desktopFacts, macosFacts, macosSetIn } from './facts.js';
import { FOLDER, folderFiles, HOST } from './folder.js';
import { buildLibrary, CPP, profileOf } from './native.js';
import { presetFor, projectOf } from './project.js';

const defaults = {
    macos: { facts: macosFacts, setIn: macosSetIn, assemble, forms: ['app'] },
    windows: { facts: desktopFacts, assemble, forms: ['app'], machines: ['x64', 'arm64'] },
    linux: { facts: desktopFacts, assemble, forms: ['app'], machines: ['x64', 'arm64'] },
    android: { facts: exportFacts, setIn: exportSetIn, assemble, forms: ['aab', 'apk'], machines: ['arm64', 'arm'] },
    ios: { facts: iosFacts, setIn: iosSetIn, assemble: assembleIos, forms: ['xcarchive', 'app'], machines: ['device', 'simulator'] },
};

const picksMachine = ({ platform, targets }) => ['windows', 'linux'].includes(platform) && targets?.length > 1;

// The stock multi-ABI exporter signs outside Godot. Keep existing APK and Gradle projects on the editor path.
const bundle = { facts: androidFacts, setIn: androidSetIn, assemble: assembleAndroid, forms: ['apk', 'aab'], machines: ['arm64', 'x64', 'arm'] };

export default function output({ presets, addonOnly = false, androidBundle = false, buildProfile } = {}, editor = { platform: HOST, arch: process.arch }) {
    if (typeof addonOnly !== 'boolean') throw new Error('crossbind: godot({ addonOnly }) takes a boolean.');
    if (typeof androidBundle !== 'boolean') throw new Error('crossbind: godot({ androidBundle }) takes a boolean.');
    if (buildProfile !== undefined && (typeof buildProfile !== 'string' || !buildProfile)) throw new Error("crossbind: godot({ buildProfile }) takes the path of a JSON file, as 'profile.json'.");
    const platforms = androidBundle ? { ...defaults, android: bundle } : defaults;
    const library = {
        runsOn: ({ platform, arch }) => Object.hasOwn(platforms, platform) && (platforms[platform].machines?.includes(arch) ?? true),
        optIn: ({ platform, arch }) => ['windows', 'linux'].includes(platform) && arch === 'arm64',
        // Use each platform's compiler for its library. The editor always runs on the host.
        image: ({ platform }) => ['macos', 'ios'].includes(platform) ? null : undefined,
        // godot-cpp's generated headers and options reach the project's sources only in one CMake tree with them.
        compiles: true,
        inputs: context => [CPP, `${context.project.root}/project.godot`,
            ...(buildProfile ? [profileOf(context.project.root, buildProfile)] : []),
            ...(!addonOnly && picksMachine(context) ? [`${context.project.root}/export_presets.cfg`] : [])],
        build(context) {
            // The editor loads its own debug library even when exporting a game for the other CPU.
            const forEditor = context.buildType === 'debug' && context.platform === editor.platform && context.arch === editor.arch;
            if (!addonOnly && picksMachine(context) && !forEditor) {
                const { project, platform, targets } = context;
                const archs = targets.map(target => target.arch);
                const preset = presetFor(project.root, platform, presets, archs);
                if (desktopArch({ preset, platform, archs }) !== context.arch) return [];
            }
            return buildLibrary(context, androidBundle, buildProfile);
        },
        // Once all of a run's builds are done: the folder Godot loads the libraries and crossbind's plugin from.
        into: { folder: FOLDER, files: (context) => folderFiles({ ...context, godot: projectOf(context.project.root).godot }) },
    };
    // A cross-exporting editor needs a debug library for its own machine, even without a preset for that machine.
    if (addonOnly) return { ...library, product: { facts: () => ({}) } };
    return {
        ...library,
        forms: Object.fromEntries(Object.entries(platforms).map(([name, spec]) => [name, [...spec.forms]])),
        assemble: (context) => platforms[context.platform].assemble(context, presets),
        product: {
            setIn: ({ platform }) => platforms[platform].setIn ?? {},
            ask: { isSigned: (context) => context.platform === 'android' ? askForKey(context) : {} },
            facts: ({ project, platform, settings, forms, needs, number, targets, buildType }) => {
                const archs = [...new Set(targets.map(({ arch }) => arch))];
                return platforms[platform].facts({
                    project: projectOf(project.root), preset: presetFor(project.root, platform, presets, archs), settings, platform, name: project.name,
                    archs, number, needs, forms, buildType,
                });
            },
        },
    };
}
