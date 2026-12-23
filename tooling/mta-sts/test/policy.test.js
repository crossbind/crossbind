import { test } from 'node:test';
import assert from 'node:assert/strict';
import worker, { POLICY } from '../worker.js';

// crossbind.dev's MX records on 6 Dec 2026: Google Workspace's five.
const MX = ['aspmx.l.google.com', 'alt1.aspmx.l.google.com', 'alt2.aspmx.l.google.com', 'alt3.aspmx.l.google.com', 'alt4.aspmx.l.google.com'];
const get = (path) => worker.fetch(new Request(`https://mta-sts.crossbind.dev${path}`));
// RFC 8461, 4.1: a pattern names a host, or with "*." any host one label longer than the rest of it.
const matches = (pattern, host) => (pattern.startsWith('*.') ? host.slice(host.indexOf('.') + 1) === pattern.slice(2) : host === pattern);

test('serves the policy as text/plain at /.well-known/mta-sts.txt, in CRLF lines, enforced for two weeks', async () => {
    const response = await get('/.well-known/mta-sts.txt');
    assert.equal(response.status, 200);
    assert.match(response.headers.get('content-type'), /^text\/plain\b/);
    assert.equal(
        await response.text(),
        'version: STSv1\r\nmode: enforce\r\nmx: aspmx.l.google.com\r\nmx: *.aspmx.l.google.com\r\nmax_age: 1209600\r\n',
    );
});

test("names a pattern for each of crossbind.dev's MX hosts", () => {
    const patterns = [...POLICY.matchAll(/^mx: (.+)\r$/gm)].map(([, pattern]) => pattern);
    for (const host of MX) {
        assert.ok(
            patterns.some((pattern) => matches(pattern, host)),
            host,
        );
    }
});

test('answers 404 at every other path', async () => {
    for (const path of ['/', '/.well-known/security.txt', '/.well-known/mta-sts.txt/x']) {
        assert.equal((await get(path)).status, 404, path);
    }
});
