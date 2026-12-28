import path from 'node:path';
import androidKey from '@crossbind/extension-android-key';
import { APPLE_TEAM } from '@crossbind/extension-macos/settings';
import { checkGodot } from './src/doctor.js';
import { findGodot } from './src/editor.js';
import output from './src/output.js';
import open from './src/open.js';
import { ignoreFolders } from './src/project.js';

// godot({ presets: { macos: 'macOS' } }) names the export preset of a platform that has more than one.
export default function godot(options = {}) {
    return {
        name: 'godot', contract: 13, root: import.meta.dirname, options,
        opens: ['godot:export'],
        ...(options.androidBundle && { extensions: [androidKey()] }),
        doctor: context => checkGodot(context, options),
        settings: {
            ...APPLE_TEAM,
            GODOT: { help: "Godot's editor program, as /Applications/Godot.app/Contents/MacOS/Godot", default: () => findGodot() },
        },
        outputs: { godot: output(options) },
        commands: {
            open: {
                help: 'opens the game the last build made on the attached Android device or headset, with its log',
                platform: true,
                run: open,
            },
            ignore: {
                help: "keep Godot's editor out of node_modules with a .gdignore, as package.json's postinstall does",
                run: ({ project: { root } }) => ignoreFolders(root, [path.join(root, 'node_modules')]),
            },
        },
    };
}
