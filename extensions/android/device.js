// The attached Android device an app or a game opens on, through the machine's adb.
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import { spawnSync } from 'node:child_process';

export { default as applicationIdOf } from './applicationIdOf.js';

const SDKS = { darwin: 'Library/Android/sdk', win32: 'AppData/Local/Android/Sdk' };

// The adb that reaches the device: the one on PATH, else the platform tools of ANDROID_HOME's SDK or Android Studio's.
// crossbind installs none.
export function adbPath() {
    const sdk = process.env.ANDROID_HOME || process.env.ANDROID_SDK_ROOT || path.join(os.homedir(), SDKS[process.platform] ?? 'Android/Sdk');
    const names = process.platform === 'win32' ? ['adb.exe', 'adb'] : ['adb'];
    const found = [...(process.env.PATH ?? '').split(path.delimiter), path.join(sdk, 'platform-tools')]
        .flatMap((dir) => names.map((name) => path.join(dir, name)))
        .find((file) => fs.statSync(file, { throwIfNoEntry: false })?.isFile());
    if (!found) {
        throw new Error('crossbind: an Android app runs on a device through adb, which is not on PATH nor in an Android SDK. Install Android\'s platform tools: `brew install --cask android-platform-tools` on macOS, `sudo apt install adb` on Debian and Ubuntu, or Android Studio.');
    }
    return found;
}

export function adb(args) {
    const program = adbPath();
    const result = spawnSync(program, args, { encoding: 'utf8' });
    if (result.status !== 0) {
        throw new Error(`crossbind: ${path.basename(program)} ${args.join(' ')} failed: ${`${result.stdout ?? ''}${result.stderr ?? ''}`.trim() || result.error?.message}`);
    }
    return result.stdout;
}

// The device ANDROID_SERIAL names, else the only one attached. crossbind starts no emulator.
export function attachedSerial() {
    const listed = adb(['devices']).split('\n').slice(1).map((line) => line.trim().split('\t'));
    const serials = listed.filter(([, status]) => status === 'device').map(([serial]) => serial);
    const serial = process.env.ANDROID_SERIAL || (serials.length === 1 ? serials[0] : null);
    if (serial) return serial;
    if (serials.length) throw new Error(`crossbind: ${serials.length} Android devices are attached (${serials.join(', ')}). Set ANDROID_SERIAL to the one the app runs on.`);
    const [locked] = listed.find(([, status]) => status === 'unauthorized') ?? [];
    throw new Error(locked
        ? `crossbind: ${locked} has not allowed this computer to debug it: accept the question it shows, in the headset where it is one.`
        : 'crossbind: no Android device is attached. Start an emulator, in Android Studio\'s Device Manager or with `emulator -avd <name>`, or connect a phone or a headset with USB debugging on.');
}

export function installOnDevice(serial, id, apk) {
    try {
        adb(['-s', serial, 'install', '-r', '-d', apk]);
    } catch (error) {
        if (!error.message.includes('INSTALL_FAILED_UPDATE_INCOMPATIBLE')) throw error;
        // As the one Google Play installs: only an uninstall replaces it, which takes its data, so the developer runs it.
        throw new Error(`crossbind: ${id} on ${serial} is signed with another key than this build, so it cannot be updated; \`adb -s ${serial} uninstall ${id}\` removes it, with its data, and the next run installs this one.`, { cause: error });
    }
}

export const endOnDevice = (serial, id) => spawnSync(adbPath(), ['-s', serial, 'shell', 'am', 'force-stop', id]);

// What shows the log of the started app's process alone, without the divider logcat starts with, until the process ends:
// what it wrote as it is, or with format 'tag' under its tag, as I/godot   : it.
// The pattern that ends logcat names it first, so it matches not the shell whose command line holds it too.
export function logOf(serial, id, tags, format = 'raw') {
    const pid = spawnSync(adbPath(), ['-s', serial, 'shell', 'pidof', id], { encoding: 'utf8' }).stdout?.trim();
    if (!pid) throw new Error(`crossbind: ${id} stopped as it started on ${serial}; its log is in \`adb logcat\`.`);
    const logcat = `logcat -v ${format} --pid=${pid} -s ${tags.join(' ')}`;
    return [adbPath(), '-s', serial, 'shell',
        `${logcat} | grep -v '^--------- ' & while [ -d /proc/${pid} ]; do sleep 1; done; pkill -f '^${logcat}'`];
}
