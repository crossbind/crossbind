// The links the run hands the app, as its system hands them: Android's app link of crossbind.dev, every other system's
// link of the extension's scheme. `session` is a session's id, or `unlisted` (one on no list) or `none` (a link that
// names no session). An id of anything but A-Z, a-z, 0-9, _ and - is refused: Android's link goes through the device's
// shell (`am start`), and a request names the session.
export const LINK_SCHEME = 'dev.crossbind.lab';
const SCHEME = `${LINK_SCHEME}://open?s=`;
const SITE = 'https://crossbind.dev/open/?s=';
const ID = /^[A-Za-z0-9_-]+$/;

// The link of a TV's QR code, by the code it shows.
export const tvLinkOf = (code, { isAndroid }) => (isAndroid ? `https://crossbind.dev/tv?code=${code}` : `${LINK_SCHEME}://tv?code=${code}`);

export function linkOf(session, { isAndroid, newId }) {
    let id = session;
    if (session === 'unlisted') id = newId();
    if (session === 'none') id = 'no-session';
    if (typeof id !== 'string' || !ID.test(id)) throw new Error(`a link names a session's id of A-Z, a-z, 0-9, _ and - alone, not ${JSON.stringify(session)}`);
    return `${isAndroid ? SITE : SCHEME}${id}`;
}
