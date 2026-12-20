// Where a sign-in returns, by the name its start keeps through the provider and back: `account`, the account's page,
// `device`, the device page, `app`, the crossbind app (worker/app-sign-in.js), or one of crossbind.dev's playgrounds:
// `playground`, the English one, and `playground-<code>`, its translation under /<code>/ (landing/src/i18n/index.js
// lists the site's languages). Never an address a request gives.
export const PLAYGROUND_LANGUAGES = Object.freeze(['ar', 'de', 'es', 'fr', 'id', 'it', 'ja', 'ko', 'pl', 'pt-BR', 'ru', 'tr', 'vi', 'zh-CN', 'zh-TW']);

const RETURNS = new Set(['account', 'device', 'app', 'dashboard', 'connect', 'assistants', 'playground', ...PLAYGROUND_LANGUAGES.map((code) => `playground-${code}`)]);

export const isHandoff = (next) => typeof next === 'string' && /^handoff-[0-9a-f]{8}(?:-[0-9a-f]{4}){3}-[0-9a-f]{12}$/.test(next);
export const isReturn = (next) => RETURNS.has(next) || isHandoff(next);

export const isPlaygroundReturn = (next) => isReturn(next) && next.startsWith('playground');

// The playground a return names, on the configured playground's origin: /tr/playground/ beside /playground/.
export function playgroundPage(next, playgroundUrl) {
    if (next === 'playground') return playgroundUrl;
    const url = new URL(playgroundUrl);
    url.pathname = `/${next.slice('playground-'.length)}${url.pathname}`;
    return url.href;
}
