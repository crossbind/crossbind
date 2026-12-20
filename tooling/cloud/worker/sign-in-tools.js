import { row } from './design.js';
import { useCloudPasskey } from './passkey-client.js';
import { emailReady } from './session.js';

export const SIGN_IN_SCRIPT = String.raw`(function bindSignIn(passkey) {
    const root = document.querySelector('[data-auth]');
    if (!root) return;
    const status = root.querySelector('[role=status]');
    const { next } = root.dataset;
    const post = async (path, details = {}) => {
        const response = await fetch('/account/auth/' + path, {
            method: 'POST', headers: { 'content-type': 'application/json' }, body: JSON.stringify({ next, ...details }),
        });
        const data = await response.json().catch(() => null);
        if (!data) throw new Error('Could not reach Cloud. Try again.');
        // A passkey or an address added to an account signed in long ago: sign in again first.
        if (!response.ok && data.confirm) window.location.assign('/account/confirm');
        if (!response.ok) throw new Error(data.error);
        if (data.location) window.location.assign(data.location);
        return data;
    };
    const run = async (button, task) => {
        if (root.getAttribute('aria-busy') === 'true') return;
        status.textContent = '';
        status.classList.remove('failed');
        root.setAttribute('aria-busy', 'true');
        button.disabled = true;
        try {
            await task();
        } catch (error) {
            status.classList.add('failed');
            const op = button.dataset.key;
            if (op && ['NotAllowedError', 'AbortError'].includes(error.name)) {
                status.textContent = op === 'register' ? 'Passkey setup was canceled or timed out. Try again.'
                    : 'Couldn’t use a passkey. Try again or sign in another way. You can add a passkey in Account.';
            } else if (op && error.name === 'SecurityError') {
                status.textContent = 'Open Cloud directly in your browser to use a passkey.';
            } else if (op === 'register' && error.name === 'InvalidStateError') {
                status.textContent = 'This device already has a passkey for this account.';
            } else status.textContent = error.message;
        } finally {
            root.removeAttribute('aria-busy');
            button.disabled = false;
        }
    };
    const mail = root.querySelector('form');
    const change = mail?.querySelector('[data-change]');
    const submit = mail?.querySelector('[type=submit]');
    const initial = submit?.textContent;
    change?.addEventListener('click', () => {
        if (root.getAttribute('aria-busy') === 'true') return;
        root.removeAttribute('data-verifying');
        mail.elements.email.readOnly = false;
        mail.elements.code.value = '';
        mail.elements.code.disabled = true;
        mail.elements.code.parentElement.hidden = true;
        change.hidden = true;
        submit.textContent = initial;
        status.textContent = '';
        mail.elements.email.focus();
        mail.elements.email.select();
    });
    mail?.addEventListener('submit', (event) => {
        event.preventDefault();
        if (submit.disabled) return;
        const code = mail.elements.code;
        run(submit, async () => {
            if (code.disabled) {
                mail.elements.email.readOnly = true;
                try {
                    await post(mail.dataset.op + '/start', { email: mail.elements.email.value });
                } catch (error) {
                    mail.elements.email.readOnly = false;
                    throw error;
                }
                root.setAttribute('data-verifying', '');
                change.hidden = false;
                code.disabled = false;
                code.parentElement.hidden = false;
                submit.textContent = 'Verify code';
                status.textContent = 'Check your inbox. The code expires in 10 minutes.';
                code.focus();
            } else {
                try {
                    await post(mail.dataset.op + '/finish', { code: code.value });
                } catch (error) {
                    code.focus();
                    code.select();
                    throw error;
                }
            }
        });
    });
    root.querySelectorAll('button[data-remove]').forEach((button) => {
        button.onclick = () => run(button, () => post('remove', { id: button.dataset.remove }));
    });
    if (!window.PublicKeyCredential || !navigator.credentials) return;
    root.querySelectorAll('button[data-key]').forEach((key) => {
        const op = key.dataset.key;
        if (typeof navigator.credentials[op === 'register' ? 'create' : 'get'] !== 'function') return;
        key.hidden = false;
        key.onclick = () => run(key, async () => {
            const { options } = await post(op + '/start');
            const credential = await passkey(options, op === 'register');
            await post(op + '/finish', { credential, label: root.querySelector('[name=label]')?.value });
        });
    });
})(${useCloudPasskey});`;

const PASSKEY = '<svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="9" cy="7" r="3.5"/><path d="M14 19H2v-1.5a4 4 0 0 1 4-4h6"/><circle cx="18" cy="12" r="3"/><path d="M18 15v6m0-3h2"/></svg>';

export async function tools(env, next, escape, user, providers = []) {
    if (!env.DB || !env.SESSION_SECRET) return '';
    const keys = user ? (await env.DB.prepare('SELECT id,label FROM passkeys WHERE user_id=? ORDER BY created_at').bind(user.id).all()).results : [];
    const email = emailReady(env) && !providers.includes('email');
    const button = `<button hidden type="button" data-key="${user ? 'register' : 'authenticate'}">${user ? 'Add a passkey' : PASSKEY + 'Continue with a passkey'}</button>`;
    const form = email ? `<form method="post" data-op="${user ? 'link-email' : 'email'}">
<label>Email address<input name="email" type="email" inputmode="email" autocapitalize="none" spellcheck="false" placeholder="you@example.com" autocomplete="email" required maxlength="254"></label>
<label hidden>Eight-digit code<input disabled required name="code" inputmode="numeric" maxlength="8" pattern="[0-9]{8}" autocomplete="one-time-code"></label>
<button type="submit"${user ? '' : ' class="primary"'}>${user ? 'Link email address' : 'Send a sign-in code'}</button>
<button type="button" class="quiet" data-change hidden>Change email</button></form>` : '';
    if (user) {
        const listed = keys.map((k) => `<li><span>${escape(k.label)}</span><button type="button" data-remove="${escape(k.id)}" aria-label="Remove ${escape(k.label)}">Remove</button></li>`);
        const passkeys = row('Passkeys', 'Use your fingerprint, face or device PIN to sign in to Cloud.',
            `${listed.length ? `<ul class="passkeys">${listed.join('')}</ul>` : ''}<label>Device name<input name="label" maxlength="60" placeholder="My laptop"></label>${button}`);
        return `<div data-auth data-next="${escape(next)}"><p role="status"></p>
${passkeys}${form ? row('Email', 'A code sent to this address signs in too.', form) : ''}</div>`;
    }
    return `<section data-auth data-next="${escape(next)}">
${form}
<p role="status" aria-live="polite"></p>
${button}
</section>`;
}
