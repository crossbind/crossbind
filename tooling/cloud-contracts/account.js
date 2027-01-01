// Where a sign-in returns, by the name its start keeps through the provider and back: `account`, the account's page,
// `device`, the device page, `app`, the crossbind app, or one of crossbind.dev's playgrounds:
// `playground`, the English one, and `playground-<code>`, its translation under /<code>/ (landing/src/i18n/index.js
// lists the site's languages). Never an address a request gives.
export const PLAYGROUND_LANGUAGES = Object.freeze(['ar', 'de', 'es', 'fr', 'id', 'it', 'ja', 'ko', 'pl', 'pt-BR', 'ru', 'tr', 'vi', 'zh-CN', 'zh-TW']);

export const returnNames = Object.freeze(['account', 'device', 'app', 'dashboard', 'connect', 'assistants', 'playground', ...PLAYGROUND_LANGUAGES.map((code) => `playground-${code}`)]);
export const accountPaths = Object.freeze(['/login', '/account', '/device', '/account.css', '/account.js', '/app/sign-in']);

export const MAX_BODY_BYTES = 1024;
export const MAX_DEVICE_CODE_LENGTH = 128;
export const DEVICE_CODE = /^[A-Za-z0-9_-]{43}$/;
// A PKCE verifier: 43 to 128 of RFC 7636's unreserved characters.
export const VERIFIER = /^[A-Za-z0-9._~-]{43,128}$/;

// RFC 8628 3.5's errors of a device's poll, in words a device can show.
export const POLL_WORDS = Object.freeze({
    invalid_grant: 'No sign-in has this code; start again.',
    expired_token: 'The code expired; start again.',
    authorization_pending: 'The code waits to be approved on the page.',
    access_denied: 'This sign-in was denied or has ended; start again.',
    matching_required: 'The code is approved: send the number the page shows.',
});

const PLATFORMS = Object.freeze({
    ios: 'iOS', ipados: 'iPadOS', android: 'Android', macos: 'macOS', windows: 'Windows', linux: 'Linux', androidtv: 'Android TV',
});
const TVS = Object.freeze(['androidtv']);
// A release's version, a prerelease's too ("2.0.0-beta.79"), and a system's ("27.1", "10.0.26100").
const VERSION = /^\d{1,4}\.\d{1,4}\.\d{1,4}(-[a-z]{1,8}\.\d{1,4})?$/;
const SYSTEM_VERSION = /^\d{1,5}(\.\d{1,5}){0,2}$/;
// The fields each client sends, and no other: nothing of a start is free text.
const FIELDS = Object.freeze({ cli: ['client', 'version'], app: ['client', 'os', 'platform', 'version'] });

// What asked, in words made from its checked fields alone and never from a name its person gave the device: "crossbind
// app 1.0.0 on iOS 27.1" or "crossbind CLI 2.0.0-beta.79". Null for a body out of its form.
export function deviceLabel(body) {
    if (body === null || typeof body !== 'object' || Array.isArray(body) || !Object.hasOwn(FIELDS, body.client)) return null;
    if (Object.keys(body).sort().join() !== FIELDS[body.client].join()) return null;
    if (typeof body.version !== 'string' || !VERSION.test(body.version)) return null;
    if (body.client === 'cli') return `crossbind CLI ${body.version}`;
    if (typeof body.platform !== 'string' || !Object.hasOwn(PLATFORMS, body.platform) || typeof body.os !== 'string' || !SYSTEM_VERSION.test(body.os)) return null;
    return `crossbind app ${body.version} on ${PLATFORMS[body.platform]} ${body.os}`;
}

// Whether the crossbind app asks from a TV, which signs in by a code; every other device of its signs in in one pass.
export const isTvApp = (body) => body?.client === 'app' && TVS.includes(body.platform);
