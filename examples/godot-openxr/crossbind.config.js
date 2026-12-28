import godot from '@crossbind/extension-godot';
import openxr from '@crossbind/extension-openxr';

const device = process.env.PULSE_DEVICE;
const xr = device
    ? openxr({ devices: [device], handTracking: true, passthrough: true })
    : openxr({ devices: ['quest', 'pico', 'steamvr'] });

export default {
    name: 'godot-xr',
    output: 'godot',
    extensions: [godot({ addonOnly: process.env.GODOT_ADDON_ONLY === '1', buildProfile: 'profile.json' }), xr],
    platforms: ['android', 'windows', 'linux', 'macos'],
    arch: ({ platform }) => ({ android: 'arm64', macos: process.arch })[platform] ?? 'x64',
};
