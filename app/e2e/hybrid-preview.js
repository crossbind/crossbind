// Only bundled into the emulator test. The local test cloud supplies the same
// project three times. The real Lab host verifies it on every opening.
import { preview } from '@crossbind/extension-preview/page';
import { RUN_PORT } from './test-build.mjs';

async function send(path, data = {}) {
    const response = await fetch('http://127.0.0.1:' + RUN_PORT + path, {
        method: 'POST', body: JSON.stringify(data), cache: 'no-store',
    });
    const result = await response.json();
    if (result.failure) throw new Error(result.failure);
    return result;
}

export async function runPreviewCheck() {
    const { roles, session } = await send('/step');
    if (roles.length === 3) {
        await preview.signOut();
        return roles;
    }
    if (!roles.length) {
        const stop = new AbortController();
        const signed = await preview.signIn({
            signal: stop.signal,
            onMessage: ({ page }) => send('/sign-in', { page }).catch(error => stop.abort(error)),
        });
        if (!signed?.account) throw new Error('Local Lab sign-in failed.');
    }
    const checked = await preview.check(session, { includePresentation: true });
    if (checked.presentation !== 'hybrid') throw new Error('Lab did not recognize the hybrid snapshot.');
    // Directly exercise the host grant on this emulator, bypassing only the
    // headset-only button. A real phone never offers that choice.
    const { url } = await preview.open(checked.session, { immersive: roles.length === 1 });
    location.assign(url);
    // The probe resumes on the next load of the app page, after this project's
    // response has reached the runner and the runner has ended its preview.
    return new Promise(() => {});
}
