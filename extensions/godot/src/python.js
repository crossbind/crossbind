import { execFileSync } from 'node:child_process';

// Doctor probes the host. A build uses its own runner, which may be a compiler image.
const probe = ([program, ...args]) => execFileSync(program, args, { encoding: 'utf8', timeout: 5000, windowsHide: true, stdio: 'pipe' });

export function pythonFor(run = probe, { archive = false, platform = process.platform } = {}) {
    // godot-cpp's CMake module asks for 3.4. The Android ZIP helper uses f-strings and
    // passes pathlib paths to subprocess, supported on Windows since Python 3.8.
    const windows = archive && platform === 'win32';
    const minimum = windows ? 8 : archive ? 6 : 4;
    let reason;
    for (const program of windows ? ['python', 'python3'] : ['python3', 'python']) {
        let version;
        try {
            version = String(run([program, '--version'], { isRead: true })).trim();
        } catch {
            continue;
        }
        if (Number(version.match(/^Python 3\.(\d+)/)?.[1]) >= minimum) return program;
        if (version) reason ??= ` ${program} says: ${version}`;
    }
    const message = archive
        ? `Godot Android packaging needs Python 3.${minimum} or later on the host. Put python3 or python on the PATH.`
        : 'godot-cpp generates its bindings with Python 3.4 or later, which this machine lacks: install Python 3 and build again.';
    throw new Error(`crossbind: ${message}${reason ?? ''}`);
}
