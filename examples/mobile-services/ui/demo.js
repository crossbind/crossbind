import './style.css';

export const el = (id) => document.getElementById(id);
export const value = (id) => el(id).value.trim();

// Only log summaries written by the demo. SDK errors and request bodies can contain credentials.
export function report(message, failed = false) {
    el('status').textContent = message;
    el('status').classList.toggle('error', failed);
    const item = document.createElement('li');
    const time = document.createElement('time');
    time.textContent = new Date().toTimeString().slice(0, 8);
    item.append(time, message);
    const log = el('log');
    log.prepend(item);
    if (log.childElementCount > 30) log.lastElementChild.remove();
}

export function action(id, run, failure = 'Action failed. Try again.') {
    const button = typeof id === 'string' ? el(id) : id;
    button.addEventListener('click', async () => {
        const panel = el('panel');
        if (panel.hasAttribute('disabled') || button.disabled) return;
        panel.setAttribute('disabled', '');
        el('status').textContent = button.textContent + '…';
        try {
            await run();
        } catch {
            report(failure, true);
        } finally {
            panel.removeAttribute('disabled');
        }
    });
}

export async function start(defaults = {}) {
    for (const [id, text] of Object.entries(defaults)) el(id).value = text ?? '';
    el('clear').addEventListener('click', () => el('log').replaceChildren());
    try {
        await globalThis.Crossbind.initNative();
        el('panel').removeAttribute('disabled');
        report('Device ready');
        return true;
    } catch {
        report('Open this demo in the iOS or Android app.', true);
        return false;
    }
}
