import forge from 'node-forge';
import { strToU8, zipSync } from 'fflate';

const { asn1, pki, pkcs12, pkcs7, md, util } = forge;
const encode = (value) => asn1.toDer(value).getBytes();
const bytes = (raw) => Uint8Array.from(raw, (c) => c.charCodeAt(0));
const raw = (buffer) => util.createBuffer(buffer).getBytes();
export const hex = (data) => util.bytesToHex(raw(data));
export const sha = async (data) => crypto.subtle.digest('SHA-256', data);
const random = () => hex(crypto.getRandomValues(new Uint8Array(16)));

export async function createBackup(appId) {
    const pair = await crypto.subtle.generateKey({
        name: 'RSASSA-PKCS1-v1_5', modulusLength: 3072, publicExponent: new Uint8Array([1, 0, 1]), hash: 'SHA-256',
    }, true, ['sign', 'verify']);
    const key = pki.privateKeyFromAsn1(asn1.fromDer(raw(await crypto.subtle.exportKey('pkcs8', pair.privateKey))));
    const cert = pki.createCertificate();
    cert.publicKey = pki.rsa.setPublicKey(key.n, key.e);
    cert.serialNumber = '01' + random();
    cert.validity.notBefore = new Date(Date.now() - 86400000);
    cert.validity.notAfter.setUTCFullYear(new Date().getUTCFullYear() + 35);
    cert.setSubject([{ name: 'commonName', value: appId }]);
    cert.setIssuer(cert.subject.attributes);
    cert.sign(key, md.sha256.create());
    const recovery = random();
    const file = pkcs12.toPkcs12Asn1(key, cert, recovery, { algorithm: 'aes256', count: 10000, friendlyName: 'upload' });
    return { recovery, backup: bytes(encode(file)) };
}

export function openBackup(appId, backup, recovery) {
    if (backup.byteLength > 16384 || !/^[a-f0-9]{32}$/.test(recovery)) throw new Error('Invalid backup.');
    const store = pkcs12.pkcs12FromAsn1(asn1.fromDer(raw(backup)), recovery);
    const bag = (bagType) => store.getBags({ bagType })[bagType][0];
    const cert = bag(pki.oids.certBag).cert;
    const key = bag(pki.oids.pkcs8ShroudedKeyBag).key;
    if (cert.subject.getField('CN').value !== appId || key.n.bitLength() < 2048 || !key.n.equals(cert.publicKey.n)
        || !cert.verify(cert) || cert.validity.notAfter < new Date()) throw new Error('Wrong upload key.');
    // The browser pins only the SHA-256 digest of the public X.509 certificate.
    const publicDer = encode(pki.certificateToAsn1(cert));
    const fingerprint = md.sha256.create().update(publicDer).digest().toHex();
    return { cert, key, fingerprint };
}

// Android App Bundles use JAR signing. Hash the exact folded sections,
// including their terminating blank line, and sign the detached .SF file.
const digest = async (data) => btoa(raw(await sha(data)));
const section = (name, hash) => 'Name: '.concat(name).replace(/(.{70})(?=.)/g, '$1\r\n ')
    + '\r\nSHA-256-Digest: ' + hash + '\r\n\r\n';

export async function signBundle(parts, { cert, key }) {
    let manifest = 'Manifest-Version: 1.0\r\n\r\n';
    let sections = '';
    for (const name of Object.keys(parts).sort()) {
        if (!/^[\x20-\x7e]+$/.test(name) || name.startsWith('META-INF/')) throw new Error('Unexpected entry.');
        const entry = section(name, await digest(parts[name]));
        manifest += entry;
        sections += section(name, await digest(strToU8(entry)));
    }
    const sf = 'Signature-Version: 1.0\r\nSHA-256-Digest-Manifest: ' + await digest(strToU8(manifest)) + '\r\n\r\n' + sections;
    const message = pkcs7.createSignedData();
    message.content = util.createBuffer(sf);
    message.addCertificate(cert);
    message.addSigner({ key, certificate: cert, digestAlgorithm: pki.oids.sha256 });
    message.sign({ detached: true });
    return zipSync({
        'META-INF/MANIFEST.MF': strToU8(manifest),
        'META-INF/UPLOAD.SF': strToU8(sf),
        'META-INF/UPLOAD.RSA': bytes(encode(message.toAsn1())),
        ...parts,
    }, { level: 6 });
}
