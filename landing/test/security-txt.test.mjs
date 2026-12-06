import { test } from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import * as openpgp from 'openpgp';
import { REPORT_VULNERABILITY_URL, SECURITY_EMAIL, SECURITY_POLICY_URL, SITE } from '../src/data.js';
import { renderSecurityTxt, signSecurityTxt } from '../src/security-txt.js';

// crossbind.dev/.well-known/security.txt (RFC 9116): where to report a vulnerability, which every build writes again,
// and the deploy signs with the key whose public half the site publishes.

const BUILT_AT = new Date('2026-12-06T15:30:00Z');
const expiresOf = (text) => new Date(text.match(/^Expires: (.+)$/m)[1]);
const DAY = 24 * 60 * 60 * 1000;
const PUBLISHED_KEY = readFileSync(new URL('../public/security-txt-signing-key.txt', import.meta.url), 'utf8');
const newKey = () => openpgp.generateKey({ type: 'ecc', curve: 'ed25519Legacy', userIDs: [{ name: 'test' }], subkeys: [], format: 'armored' });
const verify = async (signed, publicKey) => {
    const message = await openpgp.readCleartextMessage({ cleartextMessage: signed });
    const { signatures } = await openpgp.verify({ message, verificationKeys: await openpgp.readKey({ armoredKey: publicKey }) });
    return signatures[0].verified;
};

test("names SECURITY.md's two private ways in its order, then the policy, the file's own address and its language", () => {
    assert.equal(
        renderSecurityTxt(BUILT_AT),
        [
            `Contact: ${REPORT_VULNERABILITY_URL}`,
            `Contact: mailto:${SECURITY_EMAIL}`,
            'Expires: 2027-06-04T00:00:00Z',
            `Policy: ${SECURITY_POLICY_URL}`,
            `Canonical: ${SITE}/.well-known/security.txt`,
            'Preferred-Languages: en',
            '',
        ].join('\n'),
    );
});

test('expires 180 days after the day of its build, within the year RFC 9116 recommends', () => {
    for (const builtAt of [BUILT_AT, new Date('2027-07-15T00:00:00Z'), new Date('2028-02-29T23:59:59Z')]) {
        const expires = expiresOf(renderSecurityTxt(builtAt));
        const startOfDay = Date.UTC(builtAt.getUTCFullYear(), builtAt.getUTCMonth(), builtAt.getUTCDate());
        assert.equal(expires.getTime() - startOfDay, 180 * DAY);
        assert.ok(expires.getTime() - builtAt.getTime() < 365 * DAY);
    }
});

test('signs it as an OpenPGP cleartext signature, in LF lines, that verifies against the published key and fails once changed', async () => {
    const { privateKey, publicKey } = await newKey();
    const text = renderSecurityTxt(BUILT_AT);
    const signed = await signSecurityTxt(text, { privateKey, publicKey });
    assert.ok(signed.startsWith('-----BEGIN PGP SIGNED MESSAGE-----\n'));
    assert.ok(signed.includes(`\n\n${text}-----BEGIN PGP SIGNATURE-----\n`));
    assert.ok(!signed.includes('\r'));
    assert.equal(await verify(signed, publicKey), true);
    await assert.rejects(verify(signed.replace(`mailto:${SECURITY_EMAIL}`, 'mailto:someone@example.com'), publicKey));
});

test('refuses to sign with any key but the one the site publishes', async () => {
    const signer = await newKey();
    const published = await newKey();
    await assert.rejects(
        signSecurityTxt(renderSecurityTxt(BUILT_AT), { privateKey: signer.privateKey, publicKey: published.publicKey }),
        /is not the key public\/security-txt-signing-key\.txt publishes/,
    );
});

test('the published key is a public key that signs and does nothing else: no subkey a report could be encrypted to', async () => {
    const key = await openpgp.readKey({ armoredKey: PUBLISHED_KEY });
    assert.equal(key.isPrivate(), false);
    assert.deepEqual(key.getSubkeys(), []);
    assert.equal(key.getAlgorithmInfo().algorithm, 'eddsaLegacy');
});

test("SECURITY.md gives the published key's address and fingerprint, so a reader can check the signature apart from the site", async () => {
    const policy = readFileSync(new URL('../../SECURITY.md', import.meta.url), 'utf8');
    const fingerprint = (await openpgp.readKey({ armoredKey: PUBLISHED_KEY })).getFingerprint().toUpperCase().match(/.{4}/g).join(' ');
    assert.ok(policy.includes(`${SITE}/security-txt-signing-key.txt`));
    assert.ok(policy.includes(fingerprint));
});
