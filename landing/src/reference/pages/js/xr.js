export default {
    slug: 'js/xr',
    title: '@crossbind/extension-xr',
    description: 'JavaScript and React scenes for WebXR and OpenXR.',
    lede: 'JavaScript and React scenes for WebXR and OpenXR.',
    blocks: [
        { type: 'h2', id: 'session', text: 'XR.start()' },
        {
            type: 'p',
            text: 'The default mode is `immersive-vr`. The [examples](/guide/virtual-reality/) use WebXR in the browser and OpenXR in the app. Preview and frame callbacks are web only. Each subscription returns a function to unsubscribe.',
        },
        {
            type: 'code',
            file: 'preview.js',
            code: `import { XR } from '@crossbind/extension-xr';
import { scene } from './scene.js';

const options = { backend: 'web', mode: 'preview' };
if (!await XR.isSupported(options)) throw new Error('WebGL 2 required');
const session = await XR.start(options);
session.render(scene);
const off = session.onSelect(({ target }) => console.log(target?.id));
session.onFrame(ms => {
    const cube = scene.get('cube');
    if (cube) cube.rotation = [0, ms / 1000, 0];
});
session.onError(console.error);
session.onEnd(off);
window.addEventListener('pagehide', () => session.end(), { once: true });`,
        },
        { type: 'h2', id: 'native', text: 'OpenXR' },
        { type: 'p', text: 'On Android, `quest()` opens a window and `openxr()` starts in VR. To [combine them](/guide/virtual-reality/#hybrid), use `quest({ hybrid: true })` with `openxr()`. Only the Lab host uses `openxr({ preview: true })` to allow calls from the `project-xr` role.' },
        {
            type: 'p',
            text: 'In native apps, enable optional features at build time and request them again at startup. Both default to false. Support depends on the device and runtime. WebXR can request hand tracking only.',
        },
        { type: 'code', file: 'crossbind.config.js', code: `import app from '@crossbind/extension-app';
import openxr from '@crossbind/extension-openxr/app';

export default {
    output: 'app',
    platforms: ['android'],
    arch: 'arm64',
    outDir: 'release',
    extensions: [
        app({ id: 'dev.example.vr' }),
        openxr({ handTracking: true, passthrough: true }),
    ],
};` },
        { type: 'p', text: 'The Android app targets SDK 34, the only level Meta\'s store takes for VR apps. With `handTracking: true`, it also declares support for Meta VR Glasses, whose controllers are sold separately.' },
        { type: 'code', file: 'main.js', code: `import '/crossbind.js';
import { XR } from '@crossbind/extension-xr';
import { scene } from './scene.js';

await globalThis.Crossbind.initNative();
const options = { backend: 'native', handTracking: true, passthrough: true };
const supported = await XR.isSupported(options);
const session = await XR.start(supported ? options : { backend: 'native' });
session.render(scene);
const stop = session.startSimulation({
    step(ms) {
        const cube = scene.get('cube');
        if (cube) cube.position = [0, 1.6 + Math.sin(ms / 800) * 0.1, -2];
    },
});
session.onEnd(stop);` },
        {
            type: 'p',
            text: 'Native `startSimulation()` follows the headset\'s frames, and a slow step never holds them up. `XR.start()` can fail after a successful probe. On Android, pausing ends the session. Start a new one on resume. A hybrid app keeps its session through a pause. Returning to the window ends it.',
        },
        { type: 'h2', id: 'scene', text: 'Scene' },
        {
            type: 'p',
            text: 'Use metres and XYZ rotations in radians. Replace a vector to update it. A scene takes one sky and up to 1,024 objects with unique IDs. Keep labels on one line, up to 256 characters each. Native text takes up to 4,096 printable ASCII characters per scene.',
        },
        {
            type: 'code',
            file: 'scene.js',
            code: `import { Scene, Box, Text, Sky } from '@crossbind/extension-xr';

export const scene = new Scene();
const cube = new Box({
    id: 'cube', position: [0, 1.6, -2], rotation: [0, 0, 0],
    size: 0.4, color: '#ff6600',
});
const label = new Text({ text: 'Select', position: [0, 2, -2], size: 0.1 });
scene.add(cube, label, new Sky({ color: '#87ceeb' }));
scene.get('cube').size = [0.6, 0.4, 0.4];
cube.onSelect = () => scene.remove(label);
const { objects, background } = scene.snapshot();`,
        },
        { type: 'code', file: 'panels.js', code: `import { XR } from '@crossbind/extension-xr';
import { panelFromCanvas } from '@crossbind/extension-xr/layers';

// A panel shows text in any script. Pass up to four when the session starts.
const panel = panelFromCanvas(canvas, {
    id: 'status', size: [0.6, 0.2], position: [0, 1.7, -1.5],
});
const session = await XR.start({ layers: [panel] });
console.log(session.compositionLayers); // false when the scene draws the panels` },
        { type: 'h2', id: 'react', text: 'React' },
        { type: 'p', text: 'The button starts and ends the session. Unmounting ends it too. Set `autoStart` for preview or an explicit native backend. WebXR requires a gesture.' },
        {
            type: 'code',
            file: 'App.jsx',
            code: `import { useState } from 'react';
import { XR, Box, Sky, Text } from '@crossbind/extension-xr/react';

export default function App() {
    const [count, setCount] = useState(0);
    return (
        <XR enterLabel="Enter VR" exitLabel="Leave VR" onError={console.error}>
            <Sky color="#102233" />
            <Box onSelect={() => setCount(n => n + 1)} />
            <Text position={[0, 2, -2]}>{count}</Text>
        </XR>
    );
}`,
        },
        { type: 'code', file: 'App.jsx', code: `<XR autoStart options={{ backend: 'native' }} onError={console.error}>
    <Box />
</XR>` },
        { type: 'h2', id: 'godot', text: 'Godot / OpenXR' },
        { type: 'p', text: 'See [Godot export options](/reference/config/crossbind-config/#godot).' },
        {
            type: 'p',
            text: 'Enable the crossbind plugin, OpenXR and XR shaders. Android uses a Gradle preset and an ARM64 APK, or an app bundle for Google Play. XR on Android requires Godot 4.6 or later. Quest and Pico can share one APK. For vendor features, install OpenXR Vendors and choose one vendor per preset.',
        },
        {
            type: 'code',
            file: 'project.godot',
            code: `[rendering]
textures/vram_compression/import_etc2_astc=true
textures/vram_compression/import_s3tc_bptc=true

[xr]
openxr/enabled=true
shaders/enabled=true
openxr/extensions/hand_tracking=true
openxr/extensions/meta/passthrough=true`,
        },
        {
            type: 'code',
            file: 'crossbind.config.js',
            code: `import godot from '@crossbind/extension-godot';
import openxr from '@crossbind/extension-openxr';

export default {
    output: 'godot',
    platforms: ['android'],
    extensions: [
        godot({ presets: { android: 'Meta Quest' } }),
        openxr({ devices: ['quest'], handTracking: true, passthrough: true }),
    ],
};`,
        },
        {
            type: 'p',
            text: '`devices` takes `quest`, `pico`, `androidxr` and `steamvr`, and has all of them by default. On Android XR, `passthrough: true` needs no setting in `project.godot`: the game turns passthrough on with `environment_blend_mode`.',
        },
        { type: 'p', text: 'In a Quest preset, an empty Target SDK becomes 34, the only level Meta\'s store takes for VR apps. A level you set stays.' },
    ],
};
