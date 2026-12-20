import '/crossbind.js';
import * as sdk from '@crossbind/extension-secure-storage/page';
import { action, el, report, start, value } from '../../ui/demo.js';

function reset(message) {
    el('state').textContent = message;
    el('found').hidden = true;
    el('confirm').hidden = true;
}

function currentKey() {
    const name = value('key');
    if (!name) throw new Error('Empty key');
    return 'crossbind-demo.' + name;
}

action('save', async () => {
    reset('Value hidden');
    await sdk.setItem({ key: currentKey(), value: el('entry').value });
    el('entry').value = '';
    report('Sample saved. Read it here or reopen the app.');
}, 'Save failed. Check the key and device access.');

action('read', async () => {
    reset('Value hidden');
    const item = await sdk.getItem({ key: currentKey() });
    if (item === null) {
        reset('No stored value');
        return report('Key not found');
    }
    el('state').textContent = item === '' ? 'Empty string' : item;
    el('found').hidden = false;
    report('Value retrieved');
}, 'Read failed. Check the key and device access.');

action('hide', () => {
    reset('Value hidden');
    report('Value hidden');
});
action('remove', () => {
    el('confirm').hidden = false;
    report('Confirm removal below');
});
action('cancel', () => {
    el('confirm').hidden = true;
    report('Value kept');
});
action('erase', async () => {
    await sdk.removeItem({ key: currentKey() });
    reset('Sample removed');
    report('Value deleted');
}, 'Removal failed. Check device access.');

function clearDisplay() {
    el('entry').value = '';
    reset('Value hidden');
}
el('key').addEventListener('input', clearDisplay);
window.addEventListener('pagehide', clearDisplay);
document.addEventListener('visibilitychange', () => {
    if (document.hidden) clearDisplay();
});
start();
