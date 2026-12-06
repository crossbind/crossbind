import * as openpgp from 'openpgp';
import { REPORT_VULNERABILITY_URL, SECURITY_EMAIL, SECURITY_POLICY_URL, SITE } from './data.js';

// crossbind.dev/.well-known/security.txt (RFC 9116): SECURITY.md's two private ways, in its order. The file must expire;
// every deploy writes it again, so it stays valid while the site is deployed and lapses half a year after it stops.
export const SECURITY_TXT_PATH = '/.well-known/security.txt';
const VALID_DAYS = 180;

const expires = (builtAt) =>
    new Date(Date.UTC(builtAt.getUTCFullYear(), builtAt.getUTCMonth(), builtAt.getUTCDate() + VALID_DAYS)).toISOString().replace('.000Z', 'Z');

export const renderSecurityTxt = (builtAt) =>
    [
        `Contact: ${REPORT_VULNERABILITY_URL}`,
        `Contact: mailto:${SECURITY_EMAIL}`,
        `Expires: ${expires(builtAt)}`,
        `Policy: ${SECURITY_POLICY_URL}`,
        `Canonical: ${SITE}${SECURITY_TXT_PATH}`,
        'Preferred-Languages: en',
        '',
    ].join('\n');

// RFC 9116 recommends an OpenPGP cleartext signature. Only the key public/security-txt-signing-key.txt publishes may sign,
// and the result is checked against it before the site carries it. A cleartext signature covers its text with line
// endings made CRLF (RFC 4880, 7.1), so its LF form verifies alike and keeps the file in one kind of line.
export async function signSecurityTxt(text, { privateKey, publicKey }) {
    const signingKey = await openpgp.readPrivateKey({ armoredKey: privateKey });
    const publishedKey = await openpgp.readKey({ armoredKey: publicKey });
    if (signingKey.getFingerprint() !== publishedKey.getFingerprint()) {
        throw new Error(`The signing key ${signingKey.getFingerprint()} is not the key public/security-txt-signing-key.txt publishes, ${publishedKey.getFingerprint()}.`);
    }
    const message = await openpgp.createCleartextMessage({ text: text.replace(/\n$/, '') });
    const signed = (await openpgp.sign({ message, signingKeys: signingKey })).replaceAll('\r\n', '\n');
    const { signatures } = await openpgp.verify({ message: await openpgp.readCleartextMessage({ cleartextMessage: signed }), verificationKeys: publishedKey });
    await signatures[0].verified;
    return signed;
}
