import app from '@crossbind/extension-app';
import openxr from '@crossbind/extension-openxr/app';

// Keep both APKs installed so a tester can compare them on the same headset.
const features = process.env.VITE_XR_FEATURES === '1';

export default {
    name: 'crossbind-e2e-xr-app',
    output: 'app',
    platforms: ['android', 'windows'],
    arch: ({ platform }) => ({ android: 'arm64', windows: 'x64' })[platform],
    outDir: features ? 'release/hands' : 'release',
    without: ['nsis', 'zip'],
    extensions: [
        app({
            name: features ? 'Signal lights Hands' : 'Signal lights',
            id: features ? 'dev.crossbind.xr.hands' : 'dev.crossbind.xr',
            window: { width: 640, height: 480, backgroundColor: '#102233' },
        }),
        openxr({ handTracking: features, passthrough: features }),
    ],
};
