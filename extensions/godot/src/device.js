// The Godot game that runs on the attached Android device or headset: its log, until it ends.
import readline from 'node:readline';
import { endOnDevice, logOf } from '@crossbind/extension-android/device';

const LOG = ['godot:V', 'AndroidRuntime:E', 'VrApi:I'];
const LINE = /^[A-Z]\/(.+?) *: ?(.*)$/;
// What a Quest logs of each second of a game, as FPS=58/72,…,Stale=14,…: the frames shown, the display's rate and the late ones.
const RATE = /^FPS=(\d+\/\d+),.*?\bStale=(\d+)/;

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

export const startOf = (serial, id) => ['-s', serial, 'shell', 'am', 'start', '-S', '-W', id];

export default function showOnDevice({ start, log }, serial, id) {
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
