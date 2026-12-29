// A key anyone can make from this text: it tests the updates and signs no app.
import crypto from 'node:crypto';

const seed = crypto.createHash('sha256').update('crossbind e2e page updates').digest();
export const privateKey = crypto.createPrivateKey({ key: Buffer.concat([Buffer.from('302e020100300506032b657004220420', 'hex'), seed]), format: 'der', type: 'pkcs8' });
export const privateText = seed.toString('base64');
export const publicKey = crypto.createPublicKey(privateKey).export({ format: 'der', type: 'spki' }).subarray(-32).toString('base64');
// The app's address is in its binary, so the server beside it takes one port.
export const PORT = 47853;
