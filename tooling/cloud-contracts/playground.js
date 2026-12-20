// Stable messages used as translation keys by the site. Messages containing numbers stay in English.
export const errors = Object.freeze({
    jsonRequired: 'Send JSON.',
    invalidJson: 'The body is not JSON.',
    restarting: 'The compiler is restarting; try again in a moment.',
    busy: 'The compiler is busy; try again in a moment.',
    failed: 'The compiler failed; try again later.',
    dailyLimit: 'The playground has run out of compiles for today; it opens again tomorrow.',
    paused: 'The playground is paused; the examples on this page still run.',
    origin: 'Compiles are accepted from the playground page only.',
    deleted: 'This account was deleted; sign in again to make a new one.',
    blocked: 'This account or network may not compile here.',
    signedOut: 'This account was signed out everywhere; sign in again.',
    browserCheck: 'The browser check did not pass; reload the page and try again.',
    signOutOrigin: 'Sign out from the playground page.',
    https: 'crossbind cloud answers over https alone.',
    rateLimit: 'Too many requests from this network; try again in a minute.',
    notFound: 'Not found.',
});
