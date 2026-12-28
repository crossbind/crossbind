// crossbind godot open: the game the last build made, on the attached Android device or headset, with its log until it ends.
import fs from 'node:fs';
import path from 'node:path';
import readline from 'node:readline';
import { adb, applicationIdOf, attachedSerial, endOnDevice, installOnDevice, logOf } from '@crossbind/extension-android/device';
import { packageName } from './android.js';
import { exportName } from './export.js';

const LOG = ['godot:V', 'AndroidRuntime:E', 'VrApi:I'];
const LINE = /^[A-Z]\/(.+?) *: ?(.*)$/;
// What a Quest logs of each second of a game, as FPS=58/72,…,Stale=14,…: the frames shown, the display's rate and the late ones.
const RATE = /^FPS=(\d+\/\d+),.*?\bStale=(\d+)/;

function lastBuild({ project, outDir }) {
    const folder = path.resolve(project.root, outDir);
    const [last] = ['debug', 'release']
        .flatMap((buildType) => [exportName({ project, platform: 'android', arch: 'arm64', buildType }), `${packageName({ name: project.name, buildType })}.apk`])
        .map((name) => path.join(folder, name))
        .filter((file) => fs.existsSync(file))
        .sort((one, other) => fs.statSync(other).mtimeMs - fs.statSync(one).mtimeMs);
    if (!last) throw new Error(`crossbind: ${folder} holds no APK of ${project.name}: run crossbind build -o godot -p android first.`);
    return last;
}

// The device's log as the game wrote it. The frame rate shows as the game starts, for each second with late frames and for
// the first one without.
function show({ stdout }, log) {
    let isLate = true;
    const lines = readline.createInterface({ input: stdout });
    lines.on('line', (line) => {
        const [, tag, text] = LINE.exec(line) ?? [null, null, line];
        if (tag !== 'VrApi') {
            log(text);
            return;
        }
        const [, rate, late] = RATE.exec(text) ?? [];
        if (!rate) return;
        const wasLate = isLate;
        isLate = late !== '0';
        if (isLate || wasLate) log(`godot: ${rate} fps, late frames: ${late}`);
    });
    return new Promise((resolve) => { lines.once('close', resolve); });
}

export default function open(context) {
    const { platform, start, log } = context;
    if (platform !== 'android') throw new Error(`crossbind: godot open opens an Android game: choose -p android. A ${platform} game opens from its folder in the output.`);
    const apk = lastBuild(context);
    const id = applicationIdOf(apk);
    const serial = attachedSerial();
    log(`godot: opening ${path.basename(apk)} on ${serial}.`);
    installOnDevice(serial, id, apk);
    adb(['-s', serial, 'shell', 'am', 'start', '-S', '-W', id]);
    const session = start(logOf(serial, id, LOG, 'tag'), { stdio: ['ignore', 'pipe', 'inherit'] });
    const shown = show(session.child, log);
    return {
        ended: Promise.all([session.ended, shown]).then(([code]) => code),
        close() {
            endOnDevice(serial, id);
            return session.close();
        },
    };
}
