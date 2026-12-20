// A software passkey: what an authenticator answers to a sign-in's options, signed with a real P-256 key.
import { createHash, generateKeyPairSync, sign } from 'node:crypto';

const sha256 = (data) => createHash('sha256').update(data).digest();
const USER_PRESENT_AND_VERIFIED = 0x05;

export function softPasskey(id) {
    const { privateKey, publicKey } = generateKeyPairSync('ec', { namedCurve: 'P-256' });
    const { x, y } = publicKey.export({ format: 'jwk' });
    // The COSE key {1: EC2, 3: ES256, -1: P-256, -2: x, -3: y}.
    const cose = Buffer.concat([
        Buffer.from([0xa5, 0x01, 0x02, 0x03, 0x26, 0x20, 0x01, 0x21, 0x58, 0x20]), Buffer.from(x, 'base64url'),
        Buffer.from([0x22, 0x58, 0x20]), Buffer.from(y, 'base64url'),
    ]);
    let counter = 0;
    function answer(options, origin, userId) {
        counter += 1;
        const count = Buffer.alloc(4);
        count.writeUInt32BE(counter);
        const clientData = Buffer.from(JSON.stringify({ type: 'webauthn.get', challenge: options.challenge, origin, crossOrigin: false }));
        const authenticatorData = Buffer.concat([sha256(options.rpId), Buffer.from([USER_PRESENT_AND_VERIFIED]), count]);
        const signature = sign('sha256', Buffer.concat([authenticatorData, sha256(clientData)]), { key: privateKey, dsaEncoding: 'der' });
        return {
            id, rawId: id, type: 'public-key', clientExtensionResults: {},
            response: {
                authenticatorData: authenticatorData.toString('base64url'), clientDataJSON: clientData.toString('base64url'),
                signature: signature.toString('base64url'), userHandle: Buffer.from(`crossbind-${userId}`).toString('base64url'),
            },
        };
    }
    return { id, publicKey: cose.toString('base64url'), answer };
}
