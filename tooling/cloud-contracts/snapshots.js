export const MAX_SNAPSHOT_BYTES = 50 * 1024 * 1024;
export const MAX_SNAPSHOT_FILES = 500;
export const MAX_SNAPSHOTS_PER_ACCOUNT = 3;

// The snapshot archive uses 512-byte ustar records.
export const BLOCK = 512;
// A path of plain names, which a URL writes as it is; none of them . or .., and none under __crossbind/, whose paths
// this host and the crossbind app answer themselves.
const PLAIN_PATH = /^([A-Za-z0-9_@.+-]+\/)*[A-Za-z0-9_@.+-]+$/;
export const OWN_PATHS = '__crossbind/';
export const SESSION_PATH = '__crossbind/session';
// What the crossbind app's proxy adds to every request: an HMAC of the pairing key, as the dev server's gate takes it.
export const GATE_HEADER = 'x-crossbind-preview';

export const isPlainPath = (path) => typeof path === 'string' && PLAIN_PATH.test(path) && !path.startsWith(OWN_PATHS)
    && path.split('/').every((name) => name !== '.' && name !== '..');
