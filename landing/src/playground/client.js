import { DEFAULT_LANGUAGE } from '../i18n/index.js';

// The playground API (tooling/cloud/worker). VITE_PLAYGROUND_API points the dev server at `wrangler dev`.
export const API_URL = import.meta.env.VITE_PLAYGROUND_API ?? 'https://api.crossbind.dev/playground';

const TURNSTILE_SCRIPT = 'https://challenges.cloudflare.com/turnstile/v0/api.js?render=explicit';

// Every answer comes back as { status, ...body }; a body that is not JSON becomes an error the page can show. The
// service writes English: its error reads in the page's language (`i18n`, src/i18n/context.jsx) unless it names a
// number (src/i18n/tr/playground-service.js).
async function call(path, init, { t }) {
    const response = await fetch(`${API_URL}${path}`, { credentials: 'include', ...init });
    const body = await response.json().catch(() => null);
    if (!body) return { status: response.status, error: t('The playground answered {status}.', { status: response.status }) };
    return { status: response.status, ...body, ...(typeof body.error === 'string' ? { error: t(body.error) } : {}) };
}

export const fetchSession = (i18n) => call('/session', {}, i18n);

export const requestCompile = ({ files, packages }, turnstile, i18n) => call('/compile', {
    method: 'POST',
    headers: { 'content-type': 'application/json' },
    body: JSON.stringify({ files, packages, turnstile }),
}, i18n);

export const signOut = () => fetch(`${API_URL}/logout`, { method: 'POST', credentials: 'include' });

// Signing in starts on crossbind cloud's own account page, which offers Apple, Google and GitHub and comes back here
// signed in; the account is deleted on that page too.
const CLOUD_URL = new URL(API_URL).origin;
// A sign-in comes back to the playground it started on, in its language (tooling/cloud/worker/returns.js).
export const loginUrl = (lang) => `${CLOUD_URL}/login?next=${lang === DEFAULT_LANGUAGE ? 'playground' : `playground-${lang}`}`;
export const ACCOUNT_URL = `${CLOUD_URL}/login`;

let turnstileScript = null;

// Loaded only when an anonymous visitor presses Run.
function loadTurnstile({ t }) {
    turnstileScript ??= new Promise((resolve, reject) => {
        const script = document.createElement('script');
        script.src = TURNSTILE_SCRIPT;
        script.async = true;
        script.addEventListener('load', () => resolve(globalThis.turnstile));
        script.addEventListener('error', () => {
            turnstileScript = null;
            reject(new Error(t('The browser check could not load.')));
        });
        document.head.append(script);
    });
    return turnstileScript;
}

// A token is good for one compile, so every compile renders its own widget. It stays invisible unless
// Cloudflare wants the visitor to interact.
export async function turnstileToken(container, siteKey, i18n) {
    const { t } = i18n;
    const turnstile = await loadTurnstile(i18n);
    return new Promise((resolve, reject) => {
        let widget;
        const settle = (outcome) => {
            turnstile.remove(widget);
            outcome();
        };
        widget = turnstile.render(container, {
            sitekey: siteKey,
            action: 'compile',
            appearance: 'interaction-only',
            callback: (token) => settle(() => resolve(token)),
            'error-callback': () => settle(() => reject(new Error(t('The browser check did not pass; reload the page and try again.')))),
            'timeout-callback': () => settle(() => reject(new Error(t('The browser check timed out; press Run again.')))),
        });
    });
}
