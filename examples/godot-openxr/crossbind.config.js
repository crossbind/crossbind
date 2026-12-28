import godot from '@crossbind/extension-godot';
import openxr from '@crossbind/extension-openxr';

const extension = godot({ addonOnly: process.env.GODOT_ADDON_ONLY === '1' });
const device = process.env.PULSE_DEVICE;
const xr = device
    ? openxr({ devices: [device], handTracking: true, passthrough: true })
    : openxr({ devices: ['quest', 'pico', 'steamvr'] });

// Compile only the godot-cpp classes Pulse needs to keep the build within a runner's memory.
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
    extensions: [extension, xr],
    platforms: ['android', 'windows', 'linux', 'macos'],
    arch: ({ platform }) => ({ android: 'arm64', macos: process.arch })[platform] ?? 'x64',
};
