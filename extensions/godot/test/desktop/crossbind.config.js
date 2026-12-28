// A reduced godot-cpp profile keeps the smoke build small.
import godot from '../../index.js';

const arch = process.env.GODOT_DESKTOP_ARCH || 'x64';

export default {
    name: 'godot-probe', output: 'godot', platforms: ['windows', 'linux', 'macos'],
    extensions: [godot({
        addonOnly: process.env.GODOT_ADDON_ONLY === '1', buildProfile: 'profile.json',
        presets: { windows: `Windows ${arch}`, linux: `Linux ${arch}` },
    })],
    data: { 'probe.txt': 'probe.txt' },
    env: { CROSSBIND_PROBE_DATA: '_CROSSBIND_DATA_PATH_/probe.txt' },
    arch: ({ platform }) => platform === 'macos' ? process.arch : arch,
};
