import '/crossbind.js';
import * as sdk from '@crossbind/extension-supabase/page';
import { action, el, report, start, value } from '../../ui/demo.js';

let client;
let subscription;
let channel;
let userId;

async function stop() {
    const previous = channel;
    channel = undefined;
    el('watch').textContent = 'Start listening';
    el('stream').textContent = 'Listener off';
    if (previous) await client.removeChannel(previous);
}

function showSession(session) {
    const nextId = session?.user?.id;
    if (nextId !== userId) {
        el('rows').replaceChildren();
        void stop();
    }
    userId = nextId;
    el('guest').hidden = Boolean(userId);
    el('signOut').hidden = !userId;
    el('notes').hidden = !userId;
    el('state').textContent = userId ? 'Signed in' : 'Signed out';
}

action('connect', async () => {
    const url = value('url');
    const publishableKey = value('key');
    const project = await sdk.createClient({ url, publishableKey });
    const { data, error } = await project.auth.getSession();
    if (error) throw error;
    client = project;
    showSession(data.session);
    subscription = client.auth.onAuthStateChange((_event, session) => showSession(session)).data.subscription;
    el('host').textContent = new URL(url).host;
    el('key').value = '';
    el('setup').hidden = true;
    el('workspace').hidden = false;
    report('Project client ready');
}, 'Check the HTTPS project URL, publishable key and device storage.');

action('signIn', async () => {
    const email = value('email');
    const password = el('password').value;
    if (!email || !password) return report('Enter a test email and password.', true);
    el('password').value = '';
    const { data, error } = await client.auth.signInWithPassword({ email, password });
    if (error || !data.session) return report('Check the account and email provider.', true);
    el('email').value = '';
    showSession(data.session);
    report('Signed in');
}, 'Could not sign in.');

action('signOut', async () => {
    const { error } = await client.auth.signOut({ scope: 'local' });
    if (error) throw error;
    showSession(null);
    report('Signed out on this device');
}, 'Could not sign out.');

action('read', async () => {
    const reader = userId;
    const { data, error } = await client.from('notes').select('id, title').limit(10);
    if (error) throw error;
    if (!reader || reader !== userId) return;
    el('rows').replaceChildren();
    for (const row of data) {
        const item = document.createElement('li');
        item.textContent = row.title ?? 'Untitled';
        el('rows').append(item);
    }
    report(data.length ? 'Notes loaded' : 'No visible notes');
}, 'Check the notes table, columns and access rules.');

action('watch', async () => {
    if (channel) {
        await stop();
        return report('Listener stopped');
    }
    const current = client.channel('demo-notes');
    channel = current;
    el('watch').textContent = 'Stop listening';
    el('stream').textContent = 'Connecting…';
    report('Listener requested');
    current.on('postgres_changes', { event: '*', schema: 'public', table: 'notes' }, () => {
        if (channel === current) report('Notes changed. Read again to refresh.');
    }).subscribe((status) => {
        if (channel !== current) return;
        if (status === 'SUBSCRIBED') el('stream').textContent = 'Listening';
        else if (['CHANNEL_ERROR', 'TIMED_OUT', 'CLOSED'].includes(status)) {
            void stop();
            report('Listener stopped. Check Realtime settings.', true);
        }
    });
}, 'Could not start or stop the listener.');

window.addEventListener('pagehide', () => {
    subscription?.unsubscribe();
    void stop();
    el('password').value = '';
    el('rows').replaceChildren();
});
start({ url: import.meta.env.VITE_SUPABASE_URL, key: import.meta.env.VITE_SUPABASE_PUBLISHABLE_KEY });
