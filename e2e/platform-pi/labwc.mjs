// Generate a labwc autostart file from a staged copy. No package script edits a user's session.
// node e2e/platform-pi/labwc.mjs --enable < autostart > autostart.new
import { readFileSync } from 'node:fs';

export function autostart(text, action, command = 'crossbind-pi-kiosk') {
    if (!['--enable', '--disable'].includes(action)) throw new Error('Choose --enable or --disable.');
    if (typeof command !== 'string' || !/^[a-z0-9][a-z0-9+.-]+$/.test(command)) throw new Error('Invalid Debian command.');
    const marker = '# ' + command;
    const end = '# end ' + command;
    const block = [
        '', marker,
        'if [ -n "${WAYLAND_DISPLAY:-}" ] && [ -x /usr/bin/' + command + ' ]; then',
        '    GDK_BACKEND=wayland /usr/bin/' + command + ' &',
        'fi', end, '',
    ].join('\n');
    const rest = text.replace(block, '');
    if (rest.split(/\r?\n/).some(line => [marker, end].includes(line.trim()))) {
        throw new Error('Edited or duplicate kiosk entry. Keep the original autostart file.');
    }
    if (action === '--disable') return rest;
    return text === rest ? text + block : text;
}

if (import.meta.main) {
    const input = new TextDecoder('utf-8', { fatal: true, ignoreBOM: true }).decode(readFileSync(0));
    process.stdout.write(autostart(input, process.argv[2], process.argv[3]));
}
