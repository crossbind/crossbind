import { fill } from '../../i18n/index.js';
import { RELEASE } from '../../release.js';

const suffix = RELEASE.distTagSuffix;

export default {
    slug: 'virtual-reality',
    title: 'Virtual reality',
    description: 'Run a VR scene in a browser, a native app or Godot.',
    lede: 'Run the [Three.js example](https://github.com/crossbind/crossbind/tree/main/examples/web-threejs-vr) from the repository root. Select a bar to start a wave. Try `?view=react` for the JSX version.',
    blocks: [
        { type: 'code', file: 'shell', code: 'pnpm --dir examples/web-threejs-vr dev' },
        {
            type: 'p',
            text: fill('Check the [GitHub release]({release}) for `Crossbind-Quest-Pico-Test.zip` (two Android APKs) or `Crossbind-VR.zip` (all examples). The APKs use test keys.', { release: RELEASE.githubReleaseUrl }),
        },
        { type: 'h2', id: 'webxr', text: 'WebXR' },
        {
            type: 'p',
            text: 'Serve the page over HTTPS. In a headset browser, start VR directly from a click. On a desktop without a headset, use the preview. Select the orange cube to turn it green.',
        },
        { type: 'code', file: 'shell', code: `npm install @crossbind/extension-xr${suffix}` },
        { type: 'code', file: 'index.html', code: `<button disabled>Enter VR</button>
<output></output>
<script type="module" src="./scene.js"></script>` },
        {
            type: 'code',
            file: 'scene.js',
            code: `import { XR, Scene, Box } from '@crossbind/extension-xr';

const button = document.querySelector('button');
const status = document.querySelector('output');
const scene = new Scene();
const cube = new Box({ onSelect: () => { cube.color = '#34d399'; } });
scene.add(cube);

const mode = await XR.isSupported() ? 'immersive-vr' : 'preview';
if (mode === 'preview') button.textContent = 'Preview';
button.disabled = false;
button.onclick = async () => {
    button.disabled = true;
    try {
        const session = await XR.start({ mode });
        session.onEnd(() => { button.disabled = false; });
        session.render(scene);
    } catch (error) {
        status.textContent = error.message;
        button.disabled = false;
    }
};`,
        },
        { type: 'h2', id: 'app', text: 'Android / Windows' },
        {
            type: 'p',
            text: 'In [Signal lights](https://github.com/crossbind/crossbind/tree/main/examples/app-openxr), pull the trigger to light each cube. Set `VITE_XR_FEATURES=1` to try hand tracking and passthrough.',
        },
        { type: 'code', file: 'shell', code: `pnpm --dir examples/app-openxr run build:android
pnpm --dir examples/app-openxr run build:windows` },
        {
            type: 'p',
            text: 'In a [crossbind app](/guide/apps/), add the native OpenXR extension. Wait for `initNative()` before starting the [scene](/reference/js/xr/). Check head tracking, selection and exit on a headset with an active OpenXR runtime.',
        },
        {
            type: 'code',
            file: 'crossbind.config.js',
            code: `import app from '@crossbind/extension-app';
import openxr from '@crossbind/extension-openxr/app';

export default {
    output: 'app',
    platforms: ['android', 'windows'],
    arch: ({ platform }) => platform === 'android' ? 'arm64' : 'x64',
    outDir: 'release',
    extensions: [app({ id: 'dev.example.vr' }), openxr()],
};`,
        },
        {
            type: 'code',
            file: 'main.js',
            code: `import '/crossbind.js';
import { XR, Scene, Box } from '@crossbind/extension-xr';

await globalThis.Crossbind.initNative();
const session = await XR.start({ backend: 'native' });
session.render(new Scene().add(new Box({ onSelect: () => session.end() })));`,
        },
        { type: 'h2', id: 'quest', text: 'An app in a window on Quest' },
        {
            type: 'p',
            text: 'Quest shows an Android app in a window that its user moves and resizes. Add the extension to a [crossbind app](/guide/apps/). The same APK still runs on phones:',
        },
        { type: 'code', file: 'shell', code: `npm install @crossbind/extension-quest${suffix}` },
        {
            type: 'code',
            file: 'crossbind.config.js',
            code: `import app from '@crossbind/extension-app';
import quest from '@crossbind/extension-quest';

export default {
    output: 'app',
    platforms: ['android'],
    extensions: [app({ id: 'dev.example.app' }), quest()],
};`,
        },
        { type: 'code', file: 'shell', code: `npx crossbind build -p android
npx crossbind app open -p android` },
        {
            type: 'p',
            text: 'The window opens at 1024 × 640 dp. `quest({ window: { width: 800, height: 600, minWidth: 360, minHeight: 500 } })` sets another size and the least it shrinks to. A window is 320 to 1600 dp wide and 500 to 960 dp high. Check the page at 800 × 500 dp too, the size Meta VR Glasses open the default window at.',
        },
        {
            type: 'p',
            text: 'On Quest 3, Quest 3S and Meta VR Glasses, `navigator.mediaDevices.getUserMedia({ video: { facingMode: \'environment\' } })` gives the page a camera that shows the room. A request that names no direction gets the front camera, which shows the user\'s avatar.',
        },
        {
            type: 'p',
            text: 'On Quest, extensions that depend on Google services, including `admob`, `firebase-messaging` and `in-app-review`, do not work. The build warns about permissions that Meta’s store prohibits.',
        },
        { type: 'h2', id: 'hybrid', text: 'Enter VR from a Quest window' },
        {
            type: 'p',
            text: 'This Android APK opens in a 2D window. If `XR.isSupported()` succeeds, let the user click a button to call `XR.start()`. Selecting the cube calls `session.end()`. Both that action and the system Back button return to the same window.',
        },
        { type: 'code', file: 'shell', code: `npm install @crossbind/extension-app${suffix} @crossbind/extension-xr${suffix} @crossbind/extension-quest${suffix} @crossbind/extension-openxr${suffix}` },
        { type: 'code', file: 'crossbind.config.js', code: `import app from '@crossbind/extension-app';
import quest from '@crossbind/extension-quest';
import openxr from '@crossbind/extension-openxr/app';

export default {
    output: 'app',
    platforms: ['android'],
    arch: ({ platform }) => platform === 'android' ? 'arm64' : 'wasm32',
    outDir: 'release',
    extensions: ({ platform }) => [
        app({ id: 'dev.example.hybrid' }),
        ...(platform === 'android' ? [
            quest({ hybrid: true }),
            openxr(),
        ] : []),
    ],
};` },
        { type: 'code', file: 'index.html', code: `<button disabled>Enter VR</button>
<output></output>
<script type="module" src="./main.js"></script>` },
        { type: 'code', file: 'main.js', code: `import { device } from '@crossbind/extension-app/page';
import { XR, Scene, Box } from '@crossbind/extension-xr';

if (!globalThis.__crossbind_page_api) {
    await import('/crossbind.js');
    await globalThis.Crossbind.initNative();
}
const button = document.querySelector('button');
button.disabled = device.platform !== 'android' || !await XR.isSupported();
button.onclick = async () => {
    button.disabled = true;
    try {
        const session = await XR.start();
        session.onEnd(() => { button.disabled = false; });
        session.render(new Scene().add(new Box({ onSelect: () => session.end() })));
    } catch (error) {
        document.querySelector('output').textContent = error.message;
        button.disabled = false;
    }
};` },
        { type: 'code', file: 'shell', code: `npx crossbind build -p android
npx crossbind app open -p android` },
        {
            type: 'p',
            text: 'On a supported headset with a hybrid build of crossbind Lab, try **Playground → Light grid → Enter VR** even with Projects off. To test your own page, run `npx crossbind app preview` and choose **Open with VR** in [Projects](/reference/cli/app/#lab-xr). Your page still needs to call `XR.start()`.',
        },
        {
            type: 'p',
            text: 'To publish the app, follow [Meta Horizon Store](/guide/meta-horizon-store/).',
        },
        { type: 'h2', id: 'godot', text: 'Godot' },
        {
            type: 'p',
            text: 'For the [Godot example](https://github.com/crossbind/crossbind/tree/main/examples/godot-openxr), install Docker, Godot 4.8 and matching export templates. For Quest or Pico, configure the Android SDK and JDK 17 in Godot. For SteamVR, build for Windows or Linux.',
        },
        {
            type: 'code',
            file: 'crossbind.config.js',
            code: `import godot from '@crossbind/extension-godot';
import openxr from '@crossbind/extension-openxr';

export default {
    output: 'godot',
    platforms: ['android', 'windows', 'linux', 'macos'],
    extensions: [
        godot({ addonOnly: process.env.GODOT_ADDON_ONLY === '1' }),
        openxr({ devices: ['quest', 'pico', 'steamvr'] }),
    ],
};`,
        },
        { type: 'p', text: 'Build the editor’s GDExtension first with `addonOnly`, then export the game. Alternate the left and right triggers to increase the score.' },
        { type: 'code', file: 'shell', code: `cd examples/godot-openxr
GODOT_ADDON_ONLY=1 pnpm exec crossbind build -o godot -p host -b debug
pnpm run build:android
pnpm run build:windows
pnpm run build:linux` },
        {
            type: 'p',
            text: 'With a headset connected over USB, `godot open` installs and opens the last Android build and shows its log, with the frame rate on a Quest. Without one, a Mac with Apple silicon runs the project in [Meta XR Simulator](https://developers.meta.com/vr/downloads/package/meta-xr-simulator-mac-arm/), which you install yourself. It shows the scene and the controls, not the frame rate of a headset.',
        },
        { type: 'code', file: 'shell', code: `pnpm exec crossbind godot open -p android
pnpm exec crossbind openxr simulator` },
        {
            type: 'p',
            text: 'While you work on the game, `godot dev` keeps it open on the headset and shows each edit as you save it. The [Godot extension](/extensions/godot/) says which edits restart the scene or the game:',
        },
        { type: 'code', file: 'shell', code: 'pnpm exec crossbind godot dev -p android' },
        {
            type: 'p',
            text: '**Record session** in the simulator\'s header saves what your head, hands and buttons did. With `--replay`, the same moves test the game after each change. The command fails if the game logs an error, as `push_error()` does, if it crashes, or if it no longer has an action of the recording:',
        },
        { type: 'code', file: 'shell', code: 'pnpm exec crossbind openxr simulator --replay test/walk.vrs' },
        {
            type: 'p',
            text: 'For a device-specific Pulse build, install [Godot OpenXR Vendors 5.2.1](https://github.com/GodotVR/godot_openxr_vendors/releases/tag/5.2.1-stable) in the project and run `pnpm run build:android` with `PULSE_DEVICE=quest`, `PULSE_DEVICE=pico` or `PULSE_DEVICE=androidxr`.',
        },
        {
            type: 'p',
            text: 'For Android XR headsets, name `androidxr` in `devices`. Google asks for Godot 4.6.2 and OpenXR Vendors 5.1 or later, and recommends Godot\'s Mobile renderer. crossbind raises the export\'s minimum SDK to 34, as Google asks. In Play Console, add Android XR under Test and release > Advanced settings > Form factors. [Google Play](/guide/google-play/) then takes the game on a testing track of its own, and a release puts it out on Android XR alone:',
        },
        { type: 'code', file: 'shell', code: `npx crossbind upload google-play -p android --track android_xr:qa
npx crossbind release google-play -p android` },
        {
            type: 'p',
            text: 'For Steam Frame, add a Linux export preset with the architecture `arm64` in Godot. A Linux build without `-a arm64` stays x64:',
        },
        { type: 'code', file: 'shell', code: 'npx crossbind build -p linux -a arm64' },
        { type: 'p', text: 'See the [OpenXR settings](/reference/js/xr/#godot) for hand tracking and passthrough.' },
        { type: 'h2', id: 'share-godot', text: 'Share a Godot game' },
        {
            type: 'p',
            text: '`godot preview` writes the game as a preview that opens in VR in crossbind Lab. The players install no APK of the game. They need a build of Lab [with Godot in it](https://github.com/crossbind/crossbind/tree/main/app#with-godot), which the stores do not have yet. See [what a preview takes](/reference/cli/godot/#preview) first.',
        },
        {
            type: 'p',
            text: 'Create an organization in [crossbind cloud](https://cloud.crossbind.dev/) and invite the players. `cloud workspaces` lists its ID, and `cloud create` prints the ID of the project:',
        },
        { type: 'code', file: 'shell', code: `npx crossbind login
npx crossbind cloud workspaces
npx crossbind cloud create "My game" -w <workspace-id>
npx crossbind godot preview
npx crossbind cloud upload dist/preview -w <workspace-id> -p <project-id>` },
        {
            type: 'p',
            text: 'In Lab, each player signs in, chooses the organization in **Projects** and opens the game with **Open with VR**. To send a new version, run the last two commands again.',
        },
        {
            type: 'p',
            text: 'A game\'s scripts run with Lab\'s own permissions, so open only the games of people you trust. See the [limits of an upload](/reference/cli/account/#uploads).',
        },
    ],
};
