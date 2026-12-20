// Confirm it's you (panel/src/Confirm.jsx): with a sign-in older than 15 minutes a key is still made from the page. The
// dialog confirms with the account's own passkey or a code sent to its own email, and the action goes on by itself; an
// account with neither signs in again with its provider and comes back to the page.
import { readFile } from 'node:fs/promises';
import { signSession } from '../../worker/session.js';

const SESSION = '__Host-pg_session';
const OLD_MS = 20 * 60000;
// One code a minute goes to an address (worker/passwordless.js).
const MAIL_WAIT_MS = 61000;
const EMAIL = 'walk@example.test';
const DIALOG = 'dialog.confirm';

// This browser's session, signed again as if made 20 minutes ago.
async function age(page, origin) {
    const [, secret] = /"SESSION_SECRET":\s*"([^"]+)"/.exec(await readFile(new URL('./wrangler.jsonc', import.meta.url), 'utf8'));
    const cookie = (await page.context().cookies(origin)).find(({ name }) => name === SESSION);
    const { id, n } = JSON.parse(Buffer.from(cookie.value.split('.')[0], 'base64url').toString());
    await page.context().addCookies([{ ...cookie, value: await signSession({ id, name: n }, secret, Date.now() - OLD_MS) }]);
}

// page: signed in with a passkey, by GitHub, without an email, in a workspace it owns.
export async function confirmChecks(page, { origin, check, inspect }) {
    await page.setViewportSize({ width: 1280, height: 900 });
    const send = (address, options = {}) => page.request.fetch(`${origin}${address}`, { ...options, headers: { origin, ...options.headers } });
    const { workspace } = await (await send('/dashboard/api/page/shell')).json();
    const { id } = await (await send(`/dashboard/api/workspaces/${workspace.id}/projects`, { method: 'POST', data: { name: 'confirm-walk' } })).json();
    const makeKey = async (label) => {
        await page.click('label.choice:has-text("API key")');
        await page.fill('[name=label]', label);
        await page.click('button:has-text("Create key")');
    };
    const made = async () => {
        await page.waitForSelector('h2:has-text("Copy the key now")');
        const isClosed = !await page.isVisible(DIALOG);
        await page.click('button:has-text("Done")');
        return isClosed;
    };
    const mailCode = async () => (await (await send('/__standin/mail')).json()).mailCode;
    await page.goto(`${origin}/p/${id}/ci`);

    await age(page, origin);
    await makeKey('with-passkey');
    await page.waitForSelector(`${DIALOG} button:has-text("Use passkey")`);
    await inspect('confirm');
    await page.click(`${DIALOG} button:has-text("Use passkey")`);
    check('a sign-in older than 15 minutes confirms with the account\'s passkey, and the key is made without a second click', await made());

    await age(page, origin);
    await makeKey('refused');
    await page.click(`${DIALOG} button:has-text("Use another way")`);
    await page.waitForSelector(`${DIALOG} a:has-text("Continue with GitHub")`);
    await inspect('confirm-sign-in');
    await page.click(`${DIALOG} a:has-text("Continue with GitHub")`);
    await page.waitForURL(`${origin}/p/${id}/ci`);
    await makeKey('after-sign-in');
    check('an account without an email signs in again with GitHub, comes back to the page, and makes the key', await made());

    await send('/account/auth/link-email/start', { method: 'POST', data: { email: EMAIL } });
    const linked = await send('/account/auth/link-email/finish', { method: 'POST', data: { code: await mailCode() } });
    const linkedAt = Date.now();
    await age(page, origin);
    await makeKey('with-code');
    await page.click(`${DIALOG} button:has-text("Use another way")`);
    await page.waitForSelector(`${DIALOG} .failure, ${DIALOG} input[name=code]`);
    check('a second code to an address within a minute waits, and says so', await page.isVisible(`${DIALOG} .failure:has-text("Wait before requesting another email.")`));
    await page.waitForTimeout(Math.max(0, linkedAt + MAIL_WAIT_MS - Date.now()));
    await page.click(`${DIALOG} button:has-text("Use another way")`);
    await page.waitForSelector(`${DIALOG} input[name=code]`);
    const sent = await page.textContent(`${DIALOG} .confirm-code p`);
    await page.fill(`${DIALOG} input[name=code]`, '00000000');
    await page.click(`${DIALOG} button:has-text("Confirm")`);
    await page.waitForSelector(`${DIALOG} .failure`);
    await page.fill(`${DIALOG} input[name=code]`, await mailCode());
    await inspect('confirm-code');
    await page.click(`${DIALOG} button:has-text("Confirm")`);
    check('a code sent to the account\'s own email confirms after a wrong one, and the key is made without a second click',
        linked.ok() && sent.includes('w•••@example.test') && await made(), sent);

    await send('/account/unlink', { method: 'POST', form: { provider: 'email' }, maxRedirects: 0 });
    await send(`/dashboard/api/workspaces/${workspace.id}/projects/${id}`, { method: 'DELETE' });
}
