import '/crossbind.js';
import * as sdk from '@crossbind/extension-firebase-storage/page';
import { action, connect, el, report, value } from '../../ui/firebase.js';

let uploaded;

function hideLink() {
    el('address').value = '';
    el('link').hidden = true;
}

action('upload', async () => {
    const bucket = value('bucket');
    const bytes = new TextEncoder().encode(el('text').value);
    if (!bytes.length || bytes.length > 48000) return report('Enter up to 48 KB of text.', true);
    if (!bucket || bucket.includes('/')) return report('Use a bucket hostname without gs://.', true);
    const path = 'crossbind-demo/note-' + Date.now() + '-' + Math.random().toString(36).slice(2) + '.txt';
    const base64 = btoa(String.fromCharCode(...bytes));
    await sdk.upload({ bucket, path, base64, contentType: 'text/plain;charset=utf-8' });
    uploaded = { bucket, path };
    el('state').textContent = bytes.length + ' bytes';
    el('location').textContent = bucket + '/' + path;
    el('object').hidden = false;
    el('upload').disabled = true;
    el('bucket').readOnly = true;
    report('Text file uploaded. Remove it before uploading another.');
}, 'Upload failed. Check bucket access and the hostname.');

action('url', async () => {
    el('address').value = await sdk.getDownloadURL(uploaded);
    el('link').hidden = false;
    report('Download link ready. Keep it private.');
}, 'Could not request a download link.');
action('hide', () => {
    hideLink();
    report('Link hidden');
});
window.addEventListener('pagehide', hideLink);
action('delete', () => {
    el('confirm').hidden = false;
    report('Confirm removal below');
});
action('cancel', () => {
    el('confirm').hidden = true;
    report('File kept');
});
action('erase', async () => {
    await sdk.deleteObject(uploaded);
    uploaded = undefined;
    hideLink();
    el('confirm').hidden = true;
    el('object').hidden = true;
    el('upload').disabled = false;
    el('bucket').readOnly = false;
    el('state').textContent = 'File removed';
    report('Upload deleted');
}, 'Could not remove this file. Check delete permissions.');
connect(sdk);
