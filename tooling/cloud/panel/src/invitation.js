// An invitation link's secret, `/join#<secret>`: kept in the tab while its visitor signs in, and taken off the address. A
// browser that refuses storage keeps it in the address instead.
const KEY = 'crossbind.cloud.join';
const SECRET = /^[\w-]{8,128}$/;
const secretOf = (hash) => (SECRET.test(hash.slice(1)) ? hash.slice(1) : null);

export function keepInvitation(storage, { pathname, hash }, clear) {
    const secret = pathname === '/join' && secretOf(hash);
    if (!secret) return;
    try {
        storage.setItem(KEY, secret);
        clear(pathname);
    } catch {
        // The address keeps it.
    }
}

export function invitationOf(storage, hash = '') {
    try {
        const kept = storage.getItem(KEY);
        if (kept) return kept;
    } catch {
        // Refused: the address has it, if anything does.
    }
    return secretOf(hash);
}

export function dropInvitation(storage) {
    try {
        storage.removeItem(KEY);
    } catch {
        // Nothing was kept.
    }
}
