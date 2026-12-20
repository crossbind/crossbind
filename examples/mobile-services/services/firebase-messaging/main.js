import '/crossbind.js';
import * as sdk from '@crossbind/extension-firebase-messaging/page';
import { action, connect, el, report, value } from '../../ui/firebase.js';

action('permission', async () => {
    const allowed = await sdk.requestPermission();
    el('state').textContent = allowed ? 'Granted' : 'Denied';
    report(allowed ? 'Notifications allowed' : 'Notifications denied');
}, 'Could not request notification access.');

function hideToken() {
    el('deviceToken').value = '';
    el('registration').hidden = true;
}

action('token', async () => {
    hideToken();
    const token = await sdk.getToken();
    if (!token) return report('No registration token yet.', true);
    el('deviceToken').value = token;
    el('registration').hidden = false;
    report('Registration token available. Keep it private.');
}, 'Check device registration and notification setup.');
action('hide', () => {
    hideToken();
    report('Token hidden');
});

for (const [id, change] of [['join', sdk.subscribe], ['leave', sdk.unsubscribe]]) {
    action(id, async () => {
        const topic = value('topic');
        if (!/^[A-Za-z0-9_.~%-]+$/.test(topic)) return report('Enter a valid topic name.', true);
        await change({ topic });
        report(id === 'join' ? 'Subscribed to topic' : 'Unsubscribed from topic');
    }, 'Topic update failed. Check device registration.');
}

function showMessage(kind, message) {
    el('last').textContent = kind;
    el('payload').textContent = JSON.stringify(message, null, 2);
    el('payload').hidden = false;
    report(kind);
}
action('clearMessage', () => {
    el('payload').textContent = '';
    el('payload').hidden = true;
    el('last').textContent = 'No messages yet';
    report('Message cleared');
});

const listeners = [];
function stop() {
    for (const cancel of listeners.splice(0)) cancel();
    el('watch').textContent = 'Start listening';
}

action('watch', () => {
    if (listeners.length) {
        stop();
        return report('Listeners stopped');
    }
    const failed = () => {
        stop();
        report('Listeners stopped. Check notification setup.', true);
    };
    listeners.push(sdk.onMessage((item) => showMessage('Message received', item), failed));
    listeners.push(sdk.onNotificationOpened((item) => showMessage('Notification opened', item), failed));
    listeners.push(sdk.onTokenRefresh(() => {
        hideToken();
        report('Device token changed. Request it again.');
    }, failed));
    el('watch').textContent = 'Stop listening';
    report('Listening for messages, opens and token changes');
});

window.addEventListener('pagehide', () => {
    stop();
    hideToken();
});
connect(sdk);
