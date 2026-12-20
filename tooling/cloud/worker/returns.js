import { returnNames } from '../../cloud-contracts/account.js';

const RETURNS = new Set(returnNames);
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
