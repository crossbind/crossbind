import { checkedGodotOptions, godotOverrides } from './godot/index.js';
import simulator, { findSimulator } from './godot/simulator.js';

export default function openxr(requested) {
    const options = checkedGodotOptions(requested);
    return {
        name: 'openxr', contract: 13, root: import.meta.dirname, options,
        settings: {
            XR_SIMULATOR: { help: 'Meta XR Simulator, as /Applications/MetaXRSimulator.app', default: () => findSimulator() },
        },
        commands: {
            simulator: {
                help: "opens the Godot project in Meta XR Simulator, on a Mac with Apple silicon, with the arguments after -- for the game",
                options: { replay: { help: 'a recording of the simulator, as test/walk.vrs, to replay: fails where the game logs an error' } },
                run: simulator,
            },
        },
        gives: { 'godot:export': context => godotOverrides(context, options) },
    };
}
