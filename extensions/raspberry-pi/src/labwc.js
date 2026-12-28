// Generate a block in memory, leaving the user's session untouched.
export function autostart(text, action, command) {
    if (!['--enable', '--disable'].includes(action)) throw new Error('Choose --enable or --disable.');
    if (typeof command !== 'string' || !/^[a-z0-9][a-z0-9+.-]+$/.test(command)) throw new Error('Invalid Debian command.');
    if (typeof text !== 'string') throw new Error('Expected labwc configuration text.');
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
