// Run after node e2e/platform-pi/run.mjs. Use a local arm64 Debian 13 image with
// libwebkit2gtk-4.1-0, weston, dbus-daemon and dbus-run-session installed.
import assert from 'node:assert/strict';
import { spawnSync } from 'node:child_process';
import { join } from 'node:path';
import { deb, inspect } from './run.mjs';
import { autostart } from '@crossbind/extension-raspberry-pi';
import kiosk from './kiosk/package.json' with { type: 'json' };

export function checkStartup(log, titles = [undefined], labwc = false) {
    const sessions = labwc ? ['headless', 'x11'] : ['weston'];
    const expected = titles.flatMap(title => sessions.map(backend => ({ title, backend })));
    const lines = log.split('\n').filter(line => line.startsWith('KIOSK_READY '));
    const seats = log.split('\n').filter(line => line.startsWith('KIOSK_SEAT '));
    assert.equal(seats.length, labwc ? expected.length : 0, 'Missing or duplicate labwc input report');
    assert.equal(lines.length, expected.length, 'Expected one startup report per installed version and session');
    for (const [index, line] of lines.entries()) {
        const { backend, title } = expected[index];
        if (labwc) {
            const [, source, ...capabilities] = seats[index].trim().split(/\s+/);
            assert.equal(source, backend);
            // No devices on the headless backend. Xvfb provides virtual capabilities without user input.
            assert.deepEqual(capabilities.sort(), backend === 'headless' ? [] : ['keyboard', 'pointer', 'touch']);
        }
        const report = JSON.parse(line.slice('KIOSK_READY '.length));
        assert.equal(report.url, 'crossbind://app/');
        assert.deepEqual([report.platform, report.arch, report.ready], ['linux', 'arm64', 'complete']);
        if (title !== undefined) assert.equal(report.title, title);
        assert.deepEqual(report.viewport, backend === 'x11' ? [1024, 768] : [1280, 720]);
        assert.deepEqual(report.films, ['Last Ferry', 'The Kiln', 'Night Shift', 'First Light']);
        assert.match(report.features, /^WebAssembly SIMD (?:un)?available · Exceptions (?:un)?available$/);
    }
    assert.match(log, /^KIOSK_REMOVED profile preserved$/m);
}

export function wayland({ first, second, launcher, titles, runtime }) {
    const profile = '# A user setting to keep\nKIOSK_THEME=dark\n' + (runtime
        ? 'echo "$LABWC_PID" >"$HOME/started"\nexec >"$HOME/kiosk.log" 2>&1\n' : '');
    const image = process.env.PI_KIOSK_IMAGE || 'crossbind-linux-gui:latest';
    const result = spawnSync('docker', [
        'run', '--rm', '--pull=never', '--network=none', '--platform=linux/arm64', '--init', '--interactive',
        '--user=0:0', '--security-opt=no-new-privileges', '--shm-size=128m',
        '--mount', 'type=bind,readonly,source=' + first + ',target=/kiosk.deb',
        ...second ? ['--mount', 'type=bind,readonly,source=' + second + ',target=/update.deb'] : [],
        ...runtime ? ['--mount', 'type=bind,readonly,source=' + runtime + ',target=/labwc.tar'] : [],
        '--mount', 'type=bind,readonly,source=' + join(import.meta.dirname, 'wayland.sh') + ',target=/wayland.sh',
        '--entrypoint', '/bin/sh', image, '/wayland.sh', 'install',
    ], {
        input: profile + launcher, encoding: 'utf8', timeout: runtime ? 180000 : second ? 100000 : 60000,
        stdio: ['pipe', 'pipe', 'inherit'],
    });
    if (result.error) throw result.error;
    process.stdout.write(result.stdout);
    assert.equal(result.status, 0, 'The Debian package lifecycle failed');
    checkStartup(result.stdout, titles, Boolean(runtime));
    console.log('PASS Linux arm64 Debian install, offline startup and removal with', runtime ? 'labwc' : 'Weston');
}

if (import.meta.main) {
    inspect(deb);
    wayland({ first: deb, launcher: autostart('', '--enable', kiosk.name) });
}
