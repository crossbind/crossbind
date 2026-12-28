import { button, element } from './elements.js';

// Browser policy can block a new tab after the local host answers. Keep a
// direct link above the studio, outside Lab's own modal waiting sheet.
function openPage(attempt, frame) {
    if (!attempt?.page) throw new Error('Start the sign-in again.');
    const popup = window.open('about:blank', '_blank');
    if (popup) {
        popup.opener = null;
        popup.location.replace(attempt.page);
        attempt.popup = popup;
        return;
    }
    const dialog = element('dialog', 'sign-in');
    dialog.setAttribute('aria-label', 'Sign in to crossbind');
    const link = element('a', '', 'Open the sign-in page');
    link.href = attempt.page;
    link.target = '_blank';
    link.rel = 'noopener noreferrer';
    link.onclick = () => dialog.close();
    dialog.append(link, button('Back', () => dialog.close()));
    frame.ownerDocument.body.append(dialog);
    dialog.showModal();
    attempt.dialog = dialog;
}

export function labClient(frame, platform) {
    const key = 'crossbind.web.device.' + platform;
    let language = 'en', words = {}, device, signing;
    return async (name, options, signal, emit) => {
        if (name === 'setWords') {
            language = options.language;
            words = options.words ?? {};
            return;
        }
        if (name === 'openSignInPage') return openPage(signing, frame);
        if (!device) {
            try {
                device = sessionStorage.getItem(key) || crypto.randomUUID();
                sessionStorage.setItem(key, device);
            } catch {
                // With storage disabled the session lasts until a page reload.
                device = crypto.randomUUID();
            }
        }
        const attempt = name === 'signIn' ? {} : null;
        if (attempt) signing = attempt;
        try {
            const response = await fetch('/__crossbind/web/account', {
                method: 'POST', signal, credentials: 'omit', redirect: 'error',
                headers: { 'Content-Type': 'application/json', 'X-Crossbind-Device': device },
                body: JSON.stringify({ name, options, language, platform }),
            });
            if (!response.ok) throw new Error('crossbind: Lab requires the preview extension.');
            // Only signIn sends a message before its answer. Read the page URL
            // immediately so Lab can open it while the return is still pending.
            let text = '';
            if (attempt) {
                const reader = response.body.pipeThrough(new TextDecoderStream()).getReader();
                for (;;) {
                    const { done, value } = await reader.read();
                    if (done) break;
                    text += value;
                    const end = text.indexOf('\n');
                    if (end < 0) continue;
                    const { page } = JSON.parse(text.slice(0, end));
                    text = text.slice(end + 1);
                    attempt.page = page;
                    emit?.({ page });
                }
            } else text = await response.text();
            const answer = JSON.parse(text);
            if (answer.error) throw new Error(words[answer.error] ?? answer.error);
            if (name === 'signOut' && answer.result.message)
                answer.result.message = words[answer.result.message] ?? answer.result.message;
            return answer.result;
        } finally {
            if (attempt) {
                if (signing === attempt) signing = null;
                attempt.dialog?.remove();
                attempt.popup?.close();
            }
        }
    };
}
