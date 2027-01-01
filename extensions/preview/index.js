import { device, events, invoke } from '@crossbind/core-app-page';

// The crossbind app's previews of the account it is signed in to, for the app's own page: a page of a project reaches
// none of these. The token stays in the extension, which makes every call that carries it.
export const preview = {
    // The words the extension writes itself, in the page's language: { language, words }, each keyed by its English.
    setWords: async ({ language, words }) => invoke('preview.setWords', { language, words }),
    // The account in use, or null, and `accounts`, all signed in, it first and then the last used first; the cloud they
    // sign in to; and whether the system's keyring keeps their tokens, which without one are kept for the run alone.
    account: async () => invoke('preview.account'),
    // Another account signed in, by its id, in the place of the one in use, whose preview ends; answered as account() is.
    useAccount: async (id) => invoke('preview.useAccount', { account: id }),
    // The sign-in in one pass, beside the accounts signed in, whose account is then in use; five at most, the one longest
    // unused going first. onMessage gets { page } first, crossbind cloud's page for it, which openSignInPage shows;
    // it answers { account, keyring } once that page returns to the app, null where its user closed the system's sheet,
    // or pressed Cancel on the page, or rejects with what to tell its user; signal ends it. A TV has no page to show: its
    // first message is { code, page, link }, the code to approve on that page, as a QR code of link names both, or in this
    // app on a phone; then, where the two are on different networks, { number: true }, which signInNumber answers.
    signIn: async ({ onMessage, signal } = {}) => invoke(device.formFactor === 'tv' ? 'preview.signInWithCode' : 'preview.signIn', {}, { onMessage, signal }),
    // The two digits shown where a TV's code was approved, which get one try.
    signInNumber: async (number) => invoke('preview.signInNumber', { number }),
    // A TV's code, as a link brings it, with an account signed in here, by its id: { code, label, country }, what asks to
    // sign in and from where, "" where the cloud knows no country; and the answer, { number } to type on the TV, null where it needs none.
    lookUpTv: async (code, account) => invoke('preview.lookUpTv', { code, account }),
    decideTv: async (code, account, approve) => invoke('preview.decideTv', { code, account, approve }),
    // The page of the sign-in under way, in the system's sign-in sheet on iOS and macOS, a Custom Tab on Android and the
    // default browser on Windows and Linux.
    openSignInPage: async () => invoke('preview.openSignInPage'),
    // The account in use signed out, and the one used last before it in use. { revoked }, with what to tell its user where the token could not be revoked: the device signs out all the same.
    signOut: async () => invoke('preview.signOut'),
    // { message } once crossbind cloud deleted the account, with its tokens, sessions and snapshots.
    deleteAccount: async () => invoke('preview.deleteAccount'),
    // { account, sessions, message }: the account's previews, newest first, and the words for a signed-out app or an
    // empty list.
    // Pass '' for personal previews with the organization picker, or an organization id for its runnable entries.
    sessions: async (workspace) => invoke('preview.sessions', workspace === undefined ? {} : { workspace }),
    // The Open sheet's lines of a session, once its source proved it is that session; onMessage gets { waiting, reason }
    // while iOS or macOS has yet to let the app on the local network. It rejects with what to tell its user.
    check: async (session, { onMessage, signal, workspace, includePresentation } = {}) => invoke('preview.check', {
        session, ...(workspace && { workspace }), ...(includePresentation === true && { includePresentation: true }),
    }, { onMessage, signal }),
    // Only the user's choice on this opening can give the checked project OpenXR access.
    open: async (session, { immersive = false } = {}) => {
        if (typeof immersive !== 'boolean') throw new TypeError('crossbind: immersive must be a boolean.');
        return invoke('preview.open', immersive ? { session, immersive } : { session });
    },
    close: async () => invoke('preview.close'),
    // The playground's compile, signed in: { status, ...what crossbind cloud answered }. One whose token the cloud no
    // longer takes signs the device out, and rejects with the words to sign in.
    compile: async ({ files, packages }) => invoke('preview.compile', { files, packages }),
    removeSnapshot: async (session) => invoke('preview.removeSnapshot', { session }),
    // The projects opened on this device, signed in or not, in the order of their names: { projects: [{ id, name, account,
    // consents }] }, its id the name of its origin, and its consents the kinds its user answered, as { camera: true }.
    projects: async () => invoke('preview.projects'),
    // An Allow of a project of projects() made Don't Allow, as the preview's menu turns one off; it gives nothing.
    takeBack: async (id, kind) => invoke('preview.takeBack', { id, kind }),
    // What a project of projects() keeps on this device removed, in the window of the page that asks, which shows the
    // app's first page again as it ends; it answers as the clearing begins.
    clearData: async (id) => invoke('preview.clearData', { id }),
    // The links that opened the app since its page loaded, each { session }, { tv }, a TV's code, or { message } for one that
    // names neither; the
    // previews that ended but by preview.close, each { message } for one the extension ended itself and {} for one its
    // user closed from the preview's menu or with Back; and the clearings that ended, each { id, name, account }, with
    // { message } where something stays. Later ones come as the events preview.link, preview.ended and preview.cleared.
    // Listening first, then asking, misses none.
    links: async () => events.held('preview.link'),
    ended: async () => events.held('preview.ended'),
    cleared: async () => events.held('preview.cleared'),
};
