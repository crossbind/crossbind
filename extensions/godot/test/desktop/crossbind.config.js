// A reduced godot-cpp profile keeps the smoke build small.
import godot from '../../index.js';

const arch = process.env.GODOT_DESKTOP_ARCH || 'x64';
const extension = godot({ presets: { windows: `Windows ${arch}`, linux: `Linux ${arch}` } });
const output = extension.outputs.godot;
const { build, inputs } = output;
const platforms = ['windows', 'linux', 'macos'];
const profile = `${import.meta.dirname}/profile.json`;

output.inputs = context => [...inputs(context), profile];
output.build = ({ args, run, ...context }) => build({
    ...context,
    args: [...args, `-DGODOTCPP_BUILD_PROFILE=${profile}`],
    run: (argv, options) => run(argv[0] === 'make' ? ['make', '-j2'] : argv, options),
});

// The editor can load the debug library without exported applications or templates.
if (process.env.GODOT_ADDON_ONLY === '1') {
    output.product = { facts: () => ({}) };
    delete output.assemble;
    delete output.forms;
}

export default {
    name: 'godot-probe', output: 'godot', extensions: [extension], platforms,
    data: { 'probe.txt': 'probe.txt' },
    env: { CROSSBIND_PROBE_DATA: '_CROSSBIND_DATA_PATH_/probe.txt' },
    arch: ({ platform }) => platform === 'macos' ? process.arch : arch,
};
