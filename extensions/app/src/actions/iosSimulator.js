import { spawn, spawnSync } from 'node:child_process';
import { EXEC_MAX_BUFFER, appConfig, host } from '../crossbind.js';

let hasToldNoWindow = false;
// A Simulator that has just booted may refuse an app's first launch though bootstatus says it booted: simctl answers
// "failed to launch ... No such process", where a launch a moment later passes.
const LAUNCH_TRIES = 5;
const LAUNCH_RETRY_MS = 2000;

function tool(program, args) {
    const result = spawnSync(program, args, { encoding: 'utf8', maxBuffer: EXEC_MAX_BUFFER });
    if (result.status !== 0) {
        throw new Error(`crossbind: ${program} ${args.join(' ')} failed: ${`${result.stdout ?? ''}${result.stderr ?? ''}`.trim() || result.error?.message}`);
    }
    return result.stdout;
}

// Newer iOS first: 27.0 before 18.5.
function byNewerIos(a, b) {
    const index = a.version.findIndex((part, i) => part !== b.version[i]);
    return index === -1 ? 0 : (b.version[index] ?? 0) - a.version[index];
}

// The Simulator an app opens in: one already booted, or else an iPhone of the newest iOS, booted for it, which isNew
// says.
export function simulator() {
    const { devices } = JSON.parse(tool('xcrun', ['simctl', 'list', 'devices', 'available', '--json']));
    const all = Object.entries(devices)
        .filter(([runtime]) => runtime.includes('.SimRuntime.iOS-'))
        .flatMap(([runtime, list]) => list.map((device) => ({ ...device, version: runtime.split('.SimRuntime.iOS-')[1].split('-').map(Number) })));
    const booted = all.find((device) => device.state === 'Booted');
    if (booted) return { device: booted.udid, isNew: false };
    const [newest] = all.filter((device) => device.name.startsWith('iPhone')).sort(byNewerIos);
    if (!newest) throw new Error('crossbind: no iPhone Simulator is installed. Add the iOS platform in Xcode, under Settings > Components.');
    tool('xcrun', ['simctl', 'boot', newest.udid]);
    tool('xcrun', ['simctl', 'bootstatus', newest.udid, '-b']);
    return { device: newest.udid, isNew: true };
}

// Launches the app until the Simulator takes it, a few tries apart.
function launchOnceReady(device, bundleId, env) {
    for (let tries = 1; ; tries += 1) {
        const result = spawnSync('xcrun', ['simctl', 'launch', device, bundleId], { encoding: 'utf8', env });
        if (result.status === 0) return;
        if (tries === LAUNCH_TRIES) {
            throw new Error(`crossbind: the Simulator did not launch ${bundleId}: ${`${result.stdout ?? ''}${result.stderr ?? ''}`.trim() || result.error?.message}`);
        }
        Atomics.wait(new Int32Array(new SharedArrayBuffer(4)), 0, 0, LAUNCH_RETRY_MS);
    }
}

export const bundleIdOf = (app) => tool('plutil', ['-extract', 'CFBundleIdentifier', 'raw', '-o', '-', `${app}/Info.plist`]).trim();

export const endInSimulator = (device, id) => spawnSync('xcrun', ['simctl', 'terminate', device, id]);

// Removes the app of `id`, with its data, where the Simulator has it.
export function removeFromSimulator(device, id) {
    if (spawnSync('xcrun', ['simctl', 'get_app_container', device, id]).status === 0) tool('xcrun', ['simctl', 'uninstall', device, id]);
}

// Builds an iOS app's Xcode project for the Simulator, and returns the app. Without a scheme Xcode has no folder for its
// index, and Xcode 27 passes the empty path on to the C and Objective-C of a Swift package, which stops the build.
export function buildForSimulator(project, configuration = 'Release') {
    const { name } = appConfig().general;
    const products = `${appConfig().paths.build}/xcode`;
    tool('xcodebuild', ['-project', `${project}/${name}.xcodeproj`, '-configuration', configuration, '-sdk', 'iphonesimulator',
        `SYMROOT=${products}`, 'COMPILER_INDEX_STORE_ENABLE=NO', '-quiet', 'build']);
    return `${products}/${configuration}-iphonesimulator/${name}.app`;
}

// Opens a Simulator build of an iOS app, with `env` in its environment, in the Simulator of the device returned. The
// process returned carries the app's output and ends with the app; close() ends the app.
export default function openInSimulator(app, { env = {}, show = false, stdio = 'pipe', on = simulator() } = {}) {
    const { device, isNew } = on;
    // Simulator.app only shows the device, which runs the app without it as well.
    if (show && spawnSync('open', ['-b', 'com.apple.iphonesimulator']).status !== 0 && !hasToldNoWindow) {
        hasToldNoWindow = true;
        host().logger.info('crossbind: Simulator.app is not installed, so the Simulator shows no window; the app runs in it all the same.');
    }
    tool('xcrun', ['simctl', 'install', device, app]);
    const bundleId = bundleIdOf(app);
    const childEnv = { ...process.env };
    Object.entries(env).forEach(([key, value]) => {
        childEnv[`SIMCTL_CHILD_${key}`] = value;
    });
    // On a Simulator booted just now the app launches first until it is taken; its launch with the console opens it anew.
    if (isNew) launchOnceReady(device, bundleId, childEnv);
    const child = spawn('xcrun', ['simctl', 'launch', '--console-pty', '--terminate-running-process', device, bundleId], { env: childEnv, stdio });
    return { child, device, close: () => endInSimulator(device, bundleId) };
}
