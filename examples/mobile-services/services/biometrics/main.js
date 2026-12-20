import '/crossbind.js';
import * as sdk from '@crossbind/extension-biometrics/page';
import { action, el, report, start, value } from '../../ui/demo.js';

let available = false;

function lock() {
    el('state').textContent = 'Ticket locked';
    el('gate').hidden = !available;
    el('lock').hidden = true;
}

action('check', async () => {
    available = false;
    lock();
    el('availability').textContent = 'Availability unknown';
    available = await sdk.isAvailable();
    el('availability').textContent = available ? 'Biometrics available' : 'Check enrollment and device support.';
    el('gate').hidden = !available;
    report(available ? 'Ready to authenticate' : 'Biometrics unavailable');
}, 'Could not check biometrics.');

action('unlock', async () => {
    const reason = value('reason');
    if (!reason) return report('Enter a prompt message.', true);
    if (!await sdk.authenticate({ reason })) return report('Authentication canceled or unsuccessful.');
    el('state').textContent = 'Row D · Seat 12';
    el('gate').hidden = true;
    el('lock').hidden = false;
    report('Ticket unlocked');
}, 'Authentication failed. Check availability and try again.');

action('lock', () => {
    lock();
    report('Ticket locked');
});
window.addEventListener('pagehide', lock);
document.addEventListener('visibilitychange', () => {
    if (document.hidden) lock();
});
start();
