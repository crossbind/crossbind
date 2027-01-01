export default {
    slug: 'cli/godot',
    title: 'crossbind godot',
    label: 'godot',
    description: 'Run, test and share a Godot game.',
    lede: 'Run, test and share a Godot game. Install [the Godot extension](/extensions/godot/) and run the commands in the folder of `project.godot`. [crossbind build](/reference/cli/build/) exports the game.',
    blocks: [
        { type: 'h2', id: 'commands', text: 'Commands' },
        {
            type: 'entries',
            items: [
                { name: '`godot open`', text: 'Install the last Android build on the attached phone or headset, open it and show its log until the game ends. On a Quest the log includes the frame rate.' },
                { name: '`godot dev`', text: 'Install a debug build on the attached phone or headset and show each edit as you save it. It needs Godot 4.4 or later. [The extension](/extensions/godot/) says which edits restart the scene or the game.' },
                { name: '`godot preview`', text: 'Write the game to `dist/preview`, to [share it in crossbind Lab on a headset](/guide/virtual-reality/#share-godot). With `outDir` set, the folder is `preview` in it.' },
                { name: '`godot ignore`', text: "Put a `.gdignore` in `node_modules`, so that Godot's editor does not import the packages in it. A build does it too." },
                { name: '`openxr`, `openxr simulator`', text: 'Open the project in Meta XR Simulator on a Mac with Apple silicon. It comes with `@crossbind/extension-openxr`. Arguments after `--` go to the game.' },
            ],
        },
        { type: 'h2', id: 'options', text: 'Options' },
        {
            type: 'entries',
            items: [
                { name: '`-p, --platform`', text: 'Choose `android`, the only platform of `godot open` and `godot dev`.' },
                { name: '`-a, --arch`', text: 'Choose the architecture `godot dev` builds for. The default is `arm64`.' },
                { name: '`--replay <file>`', text: 'Play back a recording of the simulator, such as `test/walk.vrs`. The command fails if the game logs an error.' },
            ],
        },
        { type: 'h2', id: 'preview', text: 'What a preview takes' },
        {
            type: 'ul',
            items: [
                'A project for Godot 4.8 with a main scene and an Android export preset.',
                'A game without C++ or other GDExtensions. Godot OpenXR Vendors is the exception, as Lab carries it. Run a game with C++ with `godot dev`.',
                "The controllers' actions in `openxr_action_map.tres`, in the project's folder. Lab does not read an action map from another file.",
            ],
        },
    ],
};
