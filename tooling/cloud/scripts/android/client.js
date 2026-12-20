/* global ANDROID_SHELL */
import { strToU8 } from 'fflate';
import { assemble } from './bundle.js';
import { brandFor, readIcon } from './branding.js';
import { createBackup, hex, openBackup, sha, signBundle } from './sign.js';

const el = (id) => document.getElementById(id);
const status = document.querySelector('[role=status]');
const approve = el('approve');
const shell = () => Uint8Array.from(atob(ANDROID_SHELL), (c) => c.charCodeAt(0));
const post = async (data) => {
    const r = await fetch(location.pathname, {
        method: 'POST', headers: { 'content-type': 'application/json' }, body: JSON.stringify(data), redirect: 'error',
    });
    const result = await r.json();
    if (!r.ok) throw new Error(result.error);
    return result;
};

function download(parent, label, filename, data) {
    const a = document.createElement('a');
    a.download = filename;
    a.href = URL.createObjectURL(new Blob([data], { type: 'application/octet-stream' }));
    a.textContent = label;
    parent.append(a);
}

function enableSigning(job) {
    // No network access while handling key material. Never execute project
    // HTML in this document. It is added to the ZIP as bytes.
    const policy = document.createElement('meta');
    policy.httpEquiv = 'Content-Security-Policy';
    policy.content = "connect-src 'none'";
    document.head.append(policy);
    approve.hidden = true;
    el('keys').hidden = false;
    status.textContent = 'Revision verified. Signing runs locally.';
    const create = el('create');
    const sign = el('sign');
    const pin = 'crossbind.upload.' + job.appId;
    const known = localStorage.getItem(pin);
    if (known) {
        create.hidden = true;
        el('fingerprint').textContent = 'Reuse your previous key. Certificate SHA-256 ' + known;
    }
    let brand;
    function draw(custom) {
        brand = brandFor(job, custom);
        el('artwork').replaceChildren(brand.preview);
        const box = el('materials');
        for (const a of box.querySelectorAll('a')) URL.revokeObjectURL(a.href);
        box.replaceChildren();
        download(box, 'Save Play Store materials', job.appId + '-store.zip', brand.materials);
    }
    draw();
    el('icon').onchange = async () => {
        sign.disabled = true;
        el('brandStatus').textContent = '';
        try {
            const file = el('icon').files[0];
            const image = file ? await readIcon(file) : null;
            draw(image);
            image?.close();
            sign.disabled = false;
        } catch (e) {
            el('brandStatus').textContent = e.message;
        }
    };
    create.onclick = async () => {
        create.disabled = true;
        try {
            const { backup, recovery } = await createBackup(job.appId);
            const output = el('backup');
            const code = document.createElement('code');
            code.textContent = recovery;
            output.append('Recovery code ', code);
            download(output, 'Save encrypted backup', job.appId + '.p12', backup);
        } catch {
            status.textContent = 'Key creation failed. Check browser support and retry.';
            create.disabled = false;
        }
    };
    sign.onclick = async () => {
        const file = el('key').files[0];
        const recovery = el('recovery').value.trim();
        if (!file || file.size > 16384 || !recovery) {
            status.textContent = 'Choose the backup for this app and enter its recovery code.';
            return;
        }
        sign.disabled = true;
        el('recovery').value = '';
        const output = el('downloads');
        output.replaceChildren('Signing…');
        try {
            const key = openBackup(job.appId, await file.arrayBuffer(), recovery);
            const { fingerprint } = key;
            if (!/^[a-f0-9]{64}$/.test(fingerprint)) throw new Error('Invalid certificate fingerprint.');
            const expected = localStorage.getItem(pin);
            if (expected && fingerprint !== expected) {
                output.textContent = 'This device previously signed the app with a different certificate. Restore the original backup.';
                sign.disabled = false;
                return;
            }
            const data = await signBundle(assemble(shell(), { ...job, brand }), key);
            localStorage.setItem(pin, fingerprint);
            create.hidden = true;
            el('backup').replaceChildren();
            el('icon').disabled = true;
            el('fingerprint').textContent = 'Upload certificate SHA-256 ' + fingerprint;
            output.replaceChildren();
            download(output, 'Save signed Android bundle', job.appId + '-' + job.number + '.aab', data);
            output.append('Bundle SHA-256 ', hex(await sha(data)));
            status.textContent = 'Signed locally. Save the bundle and upload it in Play Console.';
        } catch {
            output.textContent = 'Signing failed. Check the project, backup and recovery code.';
            sign.disabled = false;
        }
    };
}

status.textContent = '';
approve.disabled = false;
approve.onclick = async () => {
    approve.disabled = true;
    try {
        const { options } = await post({ start: true });
        const credential = await navigator.credentials.get({ publicKey: PublicKeyCredential.parseRequestOptionsFromJSON(options) });
        const job = await post({ credential: credential.toJSON() });
        if (hex(await sha(strToU8(JSON.stringify(job.files)))) !== job.digest) throw new Error('Revision mismatch.');
        enableSigning(job);
    } catch (e) {
        status.textContent = e.message;
        approve.disabled = false;
    }
};
