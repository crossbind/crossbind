import crypto from 'node:crypto';
import http from 'node:http';

export const ACCESS_KEY = { UPDATER_ACCESS_KEY_ID: 'AKIDEXAMPLE', UPDATER_SECRET_ACCESS_KEY: 'a+secret/key' };

const sha256 = (bytes) => crypto.createHash('sha256').update(bytes).digest('hex');
const hmac = (key, text) => crypto.createHmac('sha256', key).update(text).digest();

// AWS Signature Version 4 as Amazon's documentation has it, from what came over the wire.
function isSigned({ method, url, headers }, body) {
    const [, id, scope, names, signature] = headers.authorization?.match(/^AWS4-HMAC-SHA256 Credential=([^/]+)\/([^,]+), SignedHeaders=([^,]+), Signature=(\w+)$/) ?? [];
    if (id !== ACCESS_KEY.UPDATER_ACCESS_KEY_ID || headers['x-amz-content-sha256'] !== sha256(body)) return false;
    const canonical = [method, url, '', ...names.split(';').map((name) => `${name}:${headers[name]}`), '', names, sha256(body)].join('\n');
    const key = scope.split('/').reduce(hmac, `AWS4${ACCESS_KEY.UPDATER_SECRET_ACCESS_KEY}`);
    return hmac(key, ['AWS4-HMAC-SHA256', headers['x-amz-date'], scope, sha256(canonical)].join('\n')).toString('hex') === signature;
}

// A bucket at /bucket, for those with the key alone, and its content for anyone at the server's root.
export async function storage() {
    const kept = new Map();
    const asked = [];
    const it = { kept, asked, isPublic: true, failing: () => null };
    const server = http.createServer(async (request, response) => {
        const body = Buffer.concat(await request.toArray());
        const end = (status, text = '') => response.writeHead(status).end(request.method === 'HEAD' ? '' : text);
        const [, key] = request.url.match(/^\/bucket(\/.*)$/) ?? [];
        if (!key) return it.isPublic && kept.has(request.url) ? end(200, kept.get(request.url).body) : end(404);
        asked.push(`${request.method} ${key}`);
        const status = it.failing(request);
        if (status) return end(status, '<Error><Code>AccessDenied</Code></Error>');
        if (!isSigned(request, body)) return end(403, '<Error><Code>SignatureDoesNotMatch</Code></Error>');
        if (request.method === 'PUT') kept.set(key, { body, headers: request.headers });
        const object = kept.get(key);
        if (!object) return end(404, '<Error><Code>NoSuchKey</Code></Error>');
        response.setHeader('content-length', request.method === 'PUT' ? 0 : object.body.length);
        return end(200, request.method === 'PUT' ? '' : object.body);
    });
    await new Promise((resolve) => { server.listen(0, '127.0.0.1', resolve); });
    const origin = `http://127.0.0.1:${server.address().port}`;
    return Object.assign(it, { origin, uploadTo: `${origin}/bucket`, close: () => server.close() });
}
