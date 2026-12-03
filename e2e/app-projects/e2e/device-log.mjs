// What a phone logged, which a run prints where it stops on one beside what its app said: on Android every buffer of
// the device's log, in the Simulator the log of the app's process and of WebKit. For e2e/run.mjs here, app/e2e/run.mjs
// and e2e/desktop-app/e2e/run.mjs.
import { spawnSync } from 'node:child_process';

const LINES = 800;
const LAST = '5m';
const LOOK_MS = 30000;
const MAX_BUFFER = 64 * 1024 * 1024;

// The device's own time, in seconds, from which deviceLog() reads: an emulator keeps a clock of its own, the Simulator
// this Mac's.
export function deviceNow({ platform, adb }) {
    if (platform !== 'android') return Date.now() / 1000;
    return Number(spawnSync(adb, ['shell', 'date', '+%s'], { encoding: 'utf8', timeout: LOOK_MS }).stdout?.trim());
}

// The local time the Simulator's log takes for --start.
const localTime = (seconds) => {
    const at = new Date(seconds * 1000);
    const two = (n) => String(n).padStart(2, '0');
    return `${at.getFullYear()}-${two(at.getMonth() + 1)}-${two(at.getDate())} ${two(at.getHours())}:${two(at.getMinutes())}:${two(at.getSeconds())}`;
};

// What the device logged since `since` (deviceNow()'s seconds), or lately, its last lines alone; in the Simulator, its
// whole log where `whole` asks for it.
export function deviceLog({
    platform, adb, device = 'booted', name, since, whole = false,
}) {
    let read;
    if (platform === 'android') {
        read = spawnSync(adb, ['logcat', '-d', '-b', 'all', ...(Number.isFinite(since) ? ['-T', `${since}.000`] : [])], {
            encoding: 'utf8', timeout: LOOK_MS, maxBuffer: MAX_BUFFER,
        });
    } else if (platform === 'ios') {
        const predicate = `subsystem BEGINSWITH "com.apple.WebKit"${name ? ` OR process == "${name}"` : ''}`;
        read = spawnSync('xcrun', ['simctl', 'spawn', device, 'log', 'show', '--style', 'compact', ...(Number.isFinite(since) ? ['--start', localTime(since)] : ['--last', LAST]),
            ...(whole ? [] : ['--predicate', predicate])], { encoding: 'utf8', timeout: LOOK_MS, maxBuffer: MAX_BUFFER });
    } else {
        return '';
    }
    const lines = `${read.stdout ?? ''}${read.error ? `(the device's log was not read: ${read.error.message})` : ''}`.split('\n');
    if (lines.length <= LINES) return lines.join('\n');
    // Since a moment: its first lines, as the app started, and its last; lately: the last alone.
    const kept = Number.isFinite(since) ? [...lines.slice(0, LINES / 2), `… ${lines.length - LINES} lines left out …`, ...lines.slice(-LINES / 2)] : lines.slice(-LINES);
    return kept.join('\n');
}
