import conan from '@crossbind/extension-conan';
import godot from '@crossbind/extension-godot';
import openxr from '@crossbind/extension-openxr';

const extension = godot({ addonOnly: process.env.GODOT_ADDON_ONLY === '1' });

// Compile only the godot-cpp classes the game needs to keep the build within the toolchain's memory.
// Conan's Jolt is a release build: the editor's debug library has to match it, and then it is as fast, too.
const output = extension.outputs.godot;
const { build, inputs } = output;
const profile = `${import.meta.dirname}/profile.json`;
output.inputs = context => [...inputs(context), profile];
output.build = ({ args, run, ...context }) => build({
    ...context,
    args: [...args, `-DGODOTCPP_BUILD_PROFILE=${profile}`, '-DCMAKE_CXX_FLAGS_DEBUG=-O2 -DNDEBUG'],
    run: (argv, options) => run(argv[0] === 'make' ? ['make', '-j4'] : argv, options),
});

export default {
    name: 'time-freeze-lab',
    output: 'godot',
    extensions: [
        conan({ joltphysics: '5.6.0' }),
        extension,
        openxr({ devices: ['quest'], handTracking: true }),
    ],
    platforms: ['android', 'macos'],
    arch: 'arm64',
};
