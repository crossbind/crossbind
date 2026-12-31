import { spawn, spawnSync } from 'node:child_process';
import { adb, adbPath, applicationIdOf, attachedSerial, endOnDevice, installOnDevice, logOf } from '@crossbind/extension-android/device';
import { ANDROID_ABIS } from './gradleProject.js';

export { adbPath, endOnDevice };

const ACTIVITY = 'dev.crossbind.app.CrossbindActivity';

// adb shell hands the device's shell one line, which splits it again.
const quoted = (text) => `'${String(text).replace(/'/g, "'\\''")}'`;

const isTelevision = (serial) => adb(['-s', serial, 'shell', 'pm', 'list', 'features']).split(/\s+/).includes('feature:android.software.leanback');

// The device an app runs on in development and in tests, and the ABI of it the app builds for. A TV is one for an app that
// has a package for TVs, which holds 32-bit code too.
export function attachedDevice({ hasTv = false } = {}) {
    const serial = attachedSerial();
    const isTv = hasTv && isTelevision(serial);
    const built = isTv ? [...ANDROID_ABIS, 'armeabi-v7a'] : ANDROID_ABIS;
    const abis = adb(['-s', serial, 'shell', 'getprop', 'ro.product.cpu.abilist']).trim().split(',');
    const abi = abis.find((one) => built.includes(one));
    if (!abi) throw new Error(`crossbind: the Android device ${serial} runs ${abis.join(', ')}, and apps build for ${built.join(' and ')}.`);
    return { serial, abi, ...(isTv && { isTv }) };
}

// Removes the app of `id`, with its data, where the device has it.
export function removeFromDevice(serial, id) {
    const listed = spawnSync(adbPath(), ['-s', serial, 'shell', 'pm', 'path', id], { encoding: 'utf8' });
    if (listed.status === 0 && listed.stdout.startsWith('package:')) adb(['-s', serial, 'uninstall', id]);
}

// Installs an APK on the attached device and opens it, with `env` as the activity's extras; a dev server's page on this
// machine reaches the device through adb reverse. The process returned carries the app's log, its page's console among
// it, and ends with the app; close() ends the app.
export default function openOnDevice(apk, { env = {}, stdio = 'pipe', serial = attachedDevice().serial } = {}) {
    const id = applicationIdOf(apk);
    installOnDevice(serial, id, apk);
    const devPort = env.CROSSBIND_APP_URL && new URL(env.CROSSBIND_APP_URL).port;
    if (devPort) adb(['-s', serial, 'reverse', `tcp:${devPort}`, `tcp:${devPort}`]);
    const extras = Object.entries(env).flatMap(([key, value]) => ['--es', key, quoted(value)]);
    adb(['-s', serial, 'shell', 'am', 'start', '-S', '-W', '-n', `${id}/${ACTIVITY}`, ...extras]);
    const [program, ...args] = logOf(serial, id, ['Crossbind:V']);
    const child = spawn(program, args, { stdio });
    return { child, device: serial, close: () => endOnDevice(serial, id) };
}
