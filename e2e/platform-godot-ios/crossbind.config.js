// Reuse the reduced profile, the native data and the editor-only build of the desktop fixture.
import desktop from '../../extensions/godot/test/desktop/crossbind.config.js';
import appStore from '../../extensions/app-store/index.js';

export default {
    ...desktop,
    extensions: [...desktop.extensions, appStore()],
    name: 'Probe',
    platforms: ['macos', 'ios'],
    arch: ({ platform }) => platform === 'macos' ? process.arch : ['device', 'simulator'],
};
