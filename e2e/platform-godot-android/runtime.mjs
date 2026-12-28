// Run the real APK and AAB splits on a dedicated API 35 x86_64 emulator after export.mjs --release and splits.py.
import assert from 'node:assert/strict';
import { execFileSync } from 'node:child_process';
import { randomUUID } from 'node:crypto';
import { lstatSync } from 'node:fs';
import { basename, join, resolve } from 'node:path';
import { setTimeout as wait } from 'node:timers/promises';

const id = 'dev.crossbind.godotprobe';
const avd = 'crossbind_godot_x64';
const names = ['base-master.apk', 'base-x86_64.apk', 'base-en.apk', 'base-xxhdpi.apk'];

export function checkDevice(serial, adb) {
    assert.match(serial ?? '', /^emulator-\d+$/, 'Specify a dedicated emulator with ANDROID_SERIAL.');
    assert.equal(adb('emu', 'avd', 'name').split(/\r?\n/)[0], avd);
    const prop = key => adb('shell', 'getprop', key);
    assert.equal(prop('ro.boot.qemu') || prop('ro.kernel.qemu'), '1');
    assert.equal(prop('ro.product.cpu.abi'), 'x86_64');
    assert.equal(prop('ro.build.version.sdk'), '35');
    assert.equal(adb('shell', 'pm', 'list', 'packages', id), '', 'Use a fresh AVD without a previous probe installation.');
}

// A fresh marker scopes the log without clearing it. Match all three results in one Godot process.
export function result(log, marker) {
    const start = log.lastIndexOf(marker);
    if (start < 0) return;
    const messages = new Map();
    for (const line of log.slice(start).split(/\r?\n/)) {
        const match = /^\s*\d+\.\d+\s+(\d+)\s+\d+\s+I\s+godot\s*:\s*(.*)$/.exec(line);
        if (!match) continue;
        const [, pid, text] = match;
        if (text.startsWith('Godot Engine v4.6.3.stable.')) messages.set(pid, new Set());
        const seen = messages.get(pid);
        if (!seen) continue;
        seen.add(text.trim());
        if (seen.has('CrossbindProbe.add(17, 25) = 42') && seen.has('CrossbindProbe.read_data() = 42')) return pid;
    }
}

export function checkInstall(paths, details, split) {
    const installed = paths.split(/\r?\n/).map(line => basename(line)).sort();
    const expected = ['base.apk'];
    if (split) expected.push('split_config.en.apk', 'split_config.x86_64.apk', 'split_config.xxhdpi.apk');
    assert.deepEqual(installed, expected);
    assert.match(details, /\bprimaryCpuAbi=x86_64\b/);
}

async function launch(adb, files) {
    const split = files.length > 1;
    const label = split ? 'AAB splits' : 'APK';
    for (const file of files) assert.ok(lstatSync(file).isFile());
    assert.match(adb(split ? 'install-multiple' : 'install', ...files), /\bSuccess\b/);
    try {
        checkInstall(adb('shell', 'pm', 'path', id), adb('shell', 'dumpsys', 'package', id), split);
        const marker = randomUUID();
        adb('shell', 'log', '-t', 'CrossbindRun', marker);
        const start = adb('shell', 'am', 'start', '-n', id + '/com.godot.game.GodotAppLauncher');
        assert.doesNotMatch(start, /Error|Exception/);
        const deadline = Date.now() + 120000;
        let log;
        do {
            await wait(1000);
            log = adb('logcat', '-d', '-v', 'epoch', '-s', 'CrossbindRun:I', 'godot:I', 'AndroidRuntime:E');
            const pid = result(log, marker);
            if (pid) {
                console.log(label, 'x86_64', files.length, 'installed file(s), Godot PID', pid,
                    'CrossbindProbe.add(17, 25) = 42, CrossbindProbe.read_data() = 42');
                return;
            }
        } while (Date.now() < deadline);
        throw new Error(label + ' did not report both values in 120 s.\n' + log.slice(-3000));
    } finally {
        // This function is reached only after checking for a fresh, dedicated AVD and a successful install.
        assert.match(adb('uninstall', id), /\bSuccess\b/);
    }
}

if (import.meta.main) {
    const serial = process.env.ANDROID_SERIAL;
    const adb = (...args) => execFileSync('adb', ['-s', serial, ...args], {
        encoding: 'utf8', timeout: 120000, maxBuffer: 4 * 1024 * 1024,
    }).trim();
    const [, , splitDir] = process.argv;
    assert.ok(splitDir, 'Pass the verified x86_64 split APK directory created by splits.py.');
    checkDevice(serial, adb);
    await launch(adb, [join(import.meta.dirname, 'dist/game/dist/godot-probe.android.apk')]);
    checkDevice(serial, adb);
    await launch(adb, names.map(name => resolve(splitDir, name)));
}
