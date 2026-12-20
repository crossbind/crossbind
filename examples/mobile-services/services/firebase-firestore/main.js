import '/crossbind.js';
import * as sdk from '@crossbind/extension-firebase-firestore/page';
import { action, connect, el, report, value } from '../../ui/firebase.js';

el('note').value = 'note-' + Date.now();
let stop;
let savedPath;

function pathForNote() {
    const name = value('note');
    if (!/^[a-zA-Z0-9_-]{1,60}$/.test(name)) throw new Error('Invalid note ID');
    return 'crossbind-demo-notes/' + name;
}

function show(note) {
    const hasText = typeof note?.text === 'string';
    el('state').textContent = hasText ? note.text : 'No note found';
    el('edit').hidden = !hasText;
}

function stopWatching() {
    stop?.();
    stop = undefined;
    el('watch').textContent = 'Listen live';
}

function resetNote() {
    stopWatching();
    savedPath = undefined;
    el('delete').hidden = true;
    el('confirm').hidden = true;
    show(null);
}

window.addEventListener('pagehide', stopWatching);
el('note').addEventListener('input', resetNote);
action('load', async () => {
    show(await sdk.getDocument({ path: pathForNote() }));
    report('Read complete');
}, 'Check the note ID and read permissions.');

action('edit', () => {
    el('draft').value = el('state').textContent;
    report('Draft updated from the cloud');
});

action('save', async () => {
    const path = pathForNote();
    const text = value('draft');
    if (!text) return report('Write a draft first.', true);
    await sdk.setDocument({ path, data: { text }, merge: true });
    savedPath = path;
    el('delete').hidden = false;
    el('confirm').hidden = true;
    show({ text });
    report('Note saved');
}, 'Check the note ID and write permissions.');

action('watch', () => {
    if (stop) {
        stopWatching();
        return report('Listener stopped');
    }
    stop = sdk.onDocument({ path: pathForNote() }, (note) => {
        show(note);
        report('Cloud copy updated');
    }, () => {
        stopWatching();
        report('Listener stopped. Check read permissions.', true);
    });
    el('watch').textContent = 'Stop listening';
    report('Listening for edits');
}, 'Check the note ID before listening.');

action('delete', () => {
    el('confirm').hidden = false;
    report('Confirm deletion below');
});
action('cancel', () => {
    el('confirm').hidden = true;
    report('Note kept');
});
action('erase', async () => {
    if (!savedPath || savedPath !== pathForNote()) return report('Save this note first.', true);
    await sdk.deleteDocument({ path: savedPath });
    resetNote();
    report('Note deleted');
}, 'Could not delete this note. Check write permissions.');
connect(sdk);
