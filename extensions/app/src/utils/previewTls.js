import { X509Certificate } from 'node:crypto';
import fs from 'node:fs';
import net from 'node:net';
import os from 'node:os';
import path from 'node:path';
import { createSecureContext } from 'node:tls';

// Keep the pair outside the project, where neither the bundler nor the build runner needs it.
function setup(address, reason) {
    const dir = '$HOME/.crossbind';
    const local = os.hostname().toLowerCase().split('.')[0] + '.local';
    const extra = net.isIP(address) && /^[a-z0-9-]+\.local$/.test(local) ? ' ' + local : '';
    return new Error([
        `crossbind: HTTPS preview at ${address} needs a certificate trusted by the device. ${reason}`,
        'Set CROSSBIND_PREVIEW_CERT and CROSSBIND_PREVIEW_KEY to PEM file paths, or create the default pair once:',
        process.platform === 'win32' ? `  New-Item -ItemType Directory -Force "${dir}"` : `  mkdir -p "${dir}"`,
        `  mkcert -cert-file "${dir}/preview-cert.pem" -key-file "${dir}/preview-key.pem" ${address}${extra}`,
        'Trust the issuing CA on the device. With mkcert, share only rootCA.pem from mkcert -CAROOT. Never share the private key.',
        'For a user-installed Android CA use --host with a reachable .local name on the certificate.' + (extra ? ` Try crossbind app preview --host${extra}` : ''),
        'Alternatively, crossbind app preview --cloud uploads a snapshot without a local certificate.',
    ].join('\n'));
}

export function previewTls(address, env = process.env, home = os.homedir()) {
    const { CROSSBIND_PREVIEW_CERT: certFile, CROSSBIND_PREVIEW_KEY: keyFile } = env;
    if (Boolean(certFile) !== Boolean(keyFile)) throw setup(address, 'Give both paths together.');
    let cert, key, leaf;
    try {
        cert = fs.readFileSync(certFile || path.join(home, '.crossbind', 'preview-cert.pem'));
        key = fs.readFileSync(keyFile || path.join(home, '.crossbind', 'preview-key.pem'));
        leaf = new X509Certificate(cert);
        // Also verify the private key matches before listing a session or starting the tool.
        createSecureContext({ cert, key });
    } catch {
        throw setup(address, 'The certificate chain or matching private key is missing or invalid.');
    }
    const now = Date.now();
    if (now < leaf.validFromDate.getTime() || now >= leaf.validToDate.getTime()) throw setup(address, 'The certificate is outside its validity period.');
    if (!(net.isIP(address) ? leaf.checkIP(address) : leaf.checkHost(address, { subject: 'never' }))) {
        throw setup(address, 'The certificate does not cover this address.');
    }
    return { cert, key };
}
