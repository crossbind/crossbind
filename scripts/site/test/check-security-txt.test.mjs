import assert from 'node:assert/strict';
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import test from 'node:test';
import { securityTxtFailure } from '../check-security-txt.mjs';

const SIGNED = [
    '-----BEGIN PGP SIGNED MESSAGE-----',
    'Hash: SHA512',
    '',
    'Contact: mailto:security@crossbind.dev',
    '-----BEGIN PGP SIGNATURE-----',
    '',
    'iHUEARYKAB0WIQQ=',
    '-----END PGP SIGNATURE-----',
    '',
].join('\n');

// A built site holding the given security.txt, or none, removed after the test.
function site(t, text) {
    const dist = fs.mkdtempSync(path.join(os.tmpdir(), 'security-txt-'));
    t.after(() => fs.rmSync(dist, { recursive: true, force: true }));
    if (text !== undefined) {
        fs.mkdirSync(path.join(dist, '.well-known'));
        fs.writeFileSync(path.join(dist, '.well-known', 'security.txt'), text);
    }
    return dist;
}

test('lets a build whose security.txt carries an OpenPGP cleartext signature deploy', (t) => {
    assert.equal(securityTxtFailure(site(t, SIGNED)), null);
});

test('stops a build whose security.txt is unsigned, and says which variable gives the build the key', (t) => {
    assert.match(securityTxtFailure(site(t, 'Contact: mailto:security@crossbind.dev\n')), /not signed.*CROSSBIND_SITE_SECURITY_TXT_KEY/);
    assert.match(securityTxtFailure(site(t, SIGNED.replace(/-----BEGIN PGP SIGNATURE-----[^]*$/, ''))), /not signed/);
});

test('stops a build with no security.txt', (t) => {
    assert.match(securityTxtFailure(site(t)), /has no \.well-known\/security\.txt/);
});
