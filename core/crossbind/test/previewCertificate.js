import tls from 'node:tls';
import { generate } from 'selfsigned';
import { afterAll, beforeAll } from 'vitest';
import { defaultRouteAddress } from '../../../extensions/app/src/utils/previewAddress.js';

// Trust this test's ephemeral certificate only in this worker. Hostname verification stays on.
export function previewCertificate() {
    const pair = {};
    const original = tls.getCACertificates();
    beforeAll(async () => {
        const ips = new Set(['127.0.0.1', '192.168.1.2', await defaultRouteAddress()]);
        const altNames = [...ips].filter(Boolean).map(ip => ({ type: 7, ip }));
        altNames.push({ type: 2, value: 'preview.local' });
        const result = await generate([{ name: 'commonName', value: 'preview.local' }], {
            algorithm: 'sha256', extensions: [{ name: 'subjectAltName', altNames }],
        });
        pair.cert = result.cert;
        pair.key = result.private;
        tls.setDefaultCACertificates([...original, pair.cert]);
    });
    afterAll(() => tls.setDefaultCACertificates(original));
    return pair;
}
