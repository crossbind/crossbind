// crossbind godot open: the game the last build made, on the attached Android device or headset, with its log until it ends.
import fs from 'node:fs';
import path from 'node:path';
import { adb, applicationIdOf, attachedSerial, endOnDevice, installOnDevice, logOf } from '@crossbind/extension-android/device';
import { packageName } from './android.js';
import { exportName } from './export.js';

const LOG = ['godot:V', 'AndroidRuntime:E'];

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

export default function open(context) {
    const { platform, start, log } = context;
    if (platform !== 'android') throw new Error(`crossbind: godot open opens an Android game: choose -p android. A ${platform} game opens from its folder in the output.`);
    const apk = lastBuild(context);
    const id = applicationIdOf(apk);
    const serial = attachedSerial();
    log(`godot: opening ${path.basename(apk)} on ${serial}.`);
    installOnDevice(serial, id, apk);
    adb(['-s', serial, 'shell', 'am', 'start', '-S', '-W', id]);
    const session = start(logOf(serial, id, LOG));
    return {
        ended: session.ended,
        close() {
            endOnDevice(serial, id);
            return session.close();
        },
    };
}
