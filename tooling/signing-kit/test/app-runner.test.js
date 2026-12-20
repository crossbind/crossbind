import { X509Certificate } from 'node:crypto';
import forge from 'node-forge';
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { unzipSync, strToU8, strFromU8 } from 'fflate';
import { createBackup, openBackup, signBundle } from '../scripts/android/sign.js';
import { assemble } from '../scripts/android/bundle.js';

test('owner can recover a project-specific upload key and sign an update', async () => {
    const app = 'dev.example.one';
    const { backup, recovery } = await createBackup(app);
    assert.throws(() => openBackup('dev.example.two', backup, recovery));
    assert.throws(() => openBackup(app, backup, '0'.repeat(32)));
    const identity = openBackup(app, backup, recovery);
    const publicCertificate = new X509Certificate(forge.pki.certificateToPem(identity.cert));
    assert.equal(identity.fingerprint, publicCertificate.fingerprint256.replaceAll(':', '').toLowerCase());
    assert.equal(openBackup(app, backup, recovery).fingerprint, identity.fingerprint);
    const path = 'base/assets/' + 'x'.repeat(100);
    const first = unzipSync(await signBundle({ [path]: strToU8('first') }, identity));
    const second = unzipSync(await signBundle({ [path]: strToU8('second') }, openBackup(app, backup, recovery)));
    assert.notDeepEqual(first['META-INF/UPLOAD.RSA'], second['META-INF/UPLOAD.RSA']);
    const manifest = strFromU8(first['META-INF/MANIFEST.MF']);
    assert.match(manifest, /SHA-256-Digest: /);
    assert.ok(manifest.split('\r\n').every((line) => line.length <= 72));
    assert.throws(() => assemble(new Uint8Array(), {}));
});
