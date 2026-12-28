import { ORIGIN, openShared, parseLink, sendBuild } from './access.js';
import { readSnapshot } from './snapshotFiles.js';

const main = document.querySelector('main');
const output = document.querySelector('aside');
const form = document.querySelector('form');
const status = document.querySelector('#status');
const input = document.querySelector('#key');
const ids = parseLink(location.hash);
const message = 'Only open builds from people you trust. The build runs in an isolated frame in this tab.';

if (!ids) status.textContent = 'This link is incomplete. Ask the sender for a new preview link.';
else if (window !== top || location.origin !== ORIGIN)
    status.textContent = 'Private previews are available only on crossbind.dev.';
else {
    status.textContent = message;
    for (const [name, id] of Object.entries(ids)) document.getElementById(name).textContent = id;
    document.querySelector('dl').hidden = false;
    form.hidden = false;
    form.addEventListener('submit', async event => {
        event.preventDefault();
        const button = form.querySelector('button');
        if (button.disabled) return;
        status.textContent = 'Checking project access…';
        button.disabled = true;
        try {
            const request = openShared(ids, input.value);
            input.value = '';
            const files = await readSnapshot(await request);
            if (!files.has('index.html')) throw new Error('The build needs index.html at its root.');
            show(files);
        } catch (error) {
            status.textContent = error.message;
            input.focus();
        } finally {
            button.disabled = false;
        }
    });
}

function show(files) {
    const studio = document.createElement('iframe');
    studio.title = 'Shared preview';
    studio.referrerPolicy = 'no-referrer';
    const ready = event => sendBuild(event, studio.contentWindow, files);
    const close = () => {
        removeEventListener('message', ready);
        removeEventListener('pagehide', close);
        studio.remove();
        output.hidden = true;
        main.hidden = false;
        status.textContent = message;
        output.querySelector('button').onclick = null;
        input.focus();
    };
    output.querySelector('button').onclick = close;
    addEventListener('message', ready);
    addEventListener('pagehide', close);
    studio.src = '/preview/share/';
    output.append(studio);
    main.hidden = true;
    output.hidden = false;
}
