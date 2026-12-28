import conan from '@crossbind/extension-conan';
import godot from '@crossbind/extension-godot';
import openxr from '@crossbind/extension-openxr';

export default {
    name: 'time-freeze-lab',
    output: 'godot',
    extensions: [
        conan({ joltphysics: '5.6.0' }),
        godot({ addonOnly: process.env.GODOT_ADDON_ONLY === '1', buildProfile: 'profile.json' }),
        openxr({ devices: ['quest'], handTracking: true }),
    ],
    platforms: ['android', 'macos'],
    arch: 'arm64',
};
