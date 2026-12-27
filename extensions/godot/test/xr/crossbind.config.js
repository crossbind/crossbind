import godot from '../../index.js';
import openxr from '../../../openxr/index.js';

const extension = godot({ addonOnly: process.env.GODOT_ADDON_ONLY === '1' });

// Compile only the godot-cpp classes needed by the test. Keep the build within a runner's memory.
const output = extension.outputs.godot;
const { build, inputs } = output;
const profile = `${import.meta.dirname}/profile.json`;
output.inputs = context => [...inputs(context), profile];
output.build = ({ args, run, ...context }) => build({
    ...context,
    args: [...args, `-DGODOTCPP_BUILD_PROFILE=${profile}`],
    run: (argv, options) => run(argv[0] === 'make' ? ['make', '-j2'] : argv, options),
});

export default {
    name: 'godot-xr',
    output: 'godot',
    extensions: [extension, openxr({ devices: ['quest', 'pico', 'steamvr'] })],
    platforms: ['android', 'windows', 'linux', 'macos'],
    arch: ({ platform }) => ({ android: 'arm64', macos: process.arch })[platform] ?? 'x64',
};
