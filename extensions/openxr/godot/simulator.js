// crossbind openxr simulator: the Godot project in Meta XR Simulator, a headset on a Mac's screen.
import fs from 'node:fs';
import path from 'node:path';

const APP = '/Applications/MetaXRSimulator.app';
const RUNTIME = path.join('Contents', 'Resources', 'MetaXRSimulator', 'meta_openxr_simulator.json');
const DOWNLOAD = 'https://developers.meta.com/vr/downloads/package/meta-xr-simulator-mac-arm/';

export const findSimulator = () => (fs.existsSync(APP) ? APP : undefined);

export default async function simulator(context, { platform, arch } = process) {
    if (platform !== 'darwin' || arch !== 'arm64') throw new Error('crossbind: openxr simulator needs a Mac with Apple silicon.');
    const { settings: { XR_SIMULATOR: app }, project, words, start } = context;
    if (!app) throw new Error(`crossbind: Meta XR Simulator is not in /Applications: download it from ${DOWNLOAD}, or name it with crossbind config set XR_SIMULATOR <path>.`);
    const runtime = path.join(app, RUNTIME);
    if (!fs.existsSync(runtime)) throw new Error(`crossbind: XR_SIMULATOR is ${app}, which is no Meta XR Simulator: name the app, as ${APP}.`);
    // Loaded here, as an app's project has this package without Godot's.
    const { default: importedProject } = await import('@crossbind/extension-godot/imported');
    const program = importedProject(context);
    // On a Mac Godot reaches OpenXR through Metal alone. With its OpenGL renderer the project opens flat, in a window.
    return start([
        program, '--xr-mode', 'on', '--rendering-method', 'mobile', '--rendering-driver', 'metal', '--path', project.root,
        ...(words.length ? ['--', ...words] : []),
    ], { env: { XR_RUNTIME_JSON: runtime } });
}
