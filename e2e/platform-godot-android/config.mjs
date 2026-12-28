import path from 'node:path';
import godot from '../../extensions/godot/index.js';

const extension = godot({ androidBundle: true });
const output = extension.outputs.godot;
const { build, inputs, into } = output;
const profile = path.resolve(import.meta.dirname, '../../extensions/godot/test/desktop/profile.json');
const local = process.env.CROSSBIND_RUNNER === 'local';
const sdk = process.env.ANDROID_HOME || process.env.ANDROID_SDK_ROOT;

// Use the same API subset as the desktop sample. The local runner uses the host SDK's r30 NDK.
output.inputs = context => [...inputs(context), profile];
output.build = ({ args, run, ...context }) => build({
    ...context,
    args: [...args, `-DGODOTCPP_BUILD_PROFILE=${profile}`,
        ...(local ? [`-DCMAKE_TOOLCHAIN_FILE=${sdk}/ndk/30.0.16248370/build/cmake/android.toolchain.cmake`] : [])],
    run: (argv, options) => run(argv[0] === 'make' ? ['make', '-j2'] : argv, options),
});

// The matching desktop build can serve the host editor during the import.
if (process.env.GODOT_EDITOR_LIBRARY) {
    const file = process.env.GODOT_EDITOR_LIBRARY;
    const platform = { darwin: 'macos', linux: 'linux', win32: 'windows' }[process.platform];
    const host = { platform, arch: process.arch, buildType: 'debug', work: path.dirname(file), files: { [path.basename(file)]: {} } };
    output.into = { ...into, files: context => into.files({ ...context, targets: [...context.targets, host] }) };
}

export default {
    name: 'godot-probe', output: 'godot', extensions: [extension], platforms: ['android'],
    data: { 'probe.txt': 'probe.txt' },
    env: { CROSSBIND_PROBE_DATA: '_CROSSBIND_DATA_PATH_/probe.txt' },
};
