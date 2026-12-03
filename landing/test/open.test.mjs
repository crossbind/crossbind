import { test } from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { appLink } from '../public/open/open.js';
import { SITE_ROUTES } from '../src/site-pages.js';

// crossbind.dev/open/?s=<session>, the address of a preview's QR code: a page of its own, which hands a session's id to
// the crossbind app by its scheme and asks nothing of any server.

const html = readFileSync(new URL('../public/open/index.html', import.meta.url), 'utf8');
const headers = readFileSync(new URL('../public/_headers', import.meta.url), 'utf8');
const ruleOf = (path) => headers.match(new RegExp(`^${path.replaceAll('*', '\\*')}\\n((?: {2}.+\\n?)+)`, 'm'))?.[1].trim().split('\n').map((line) => line.trim());
const SESSION = 'IRVUB8Fpwuh0lT_7NkiJ8Q';

// Apple's platforms read crossbind.dev/.well-known/apple-app-site-association, over https and with no redirect, to open
// the site's links in an app: once the crossbind app is installed, a preview's link opens it in place of this page.
const ASSOCIATION = '/.well-known/apple-app-site-association';
// Android reads crossbind.dev/.well-known/assetlinks.json, over https and with no redirect, to open the links the crossbind
// app's manifest names in it, once it is installed and signed by a certificate the file names.
const STATEMENTS = '/.well-known/assetlinks.json';
const APP_STORE_ID = '6842576112';
// A rule's path as Cloudflare Pages reads it in _headers and _redirects: * takes any run of characters, :name a segment.
const takes = (rule, path) =>
    new RegExp(`^${rule.split('*').map((part) => part.replace(/[-/\\^$*+?.()|[\]{}]/g, '\\$&')).join('.*').replace(/:[A-Za-z]\w*/g, '[^/]+')}$`).test(path);
const rulePaths = (file) => file.split('\n').filter((line) => line.startsWith('/')).map((line) => line.split(/\s+/)[0]);

test('hands the crossbind app the session its address names, as dev.crossbind.app://open?s=<session>', () => {
    assert.equal(appLink(`?s=${SESSION}`), `dev.crossbind.app://open?s=${SESSION}`);
    assert.equal(appLink(`?x=1&s=${SESSION}`), `dev.crossbind.app://open?s=${SESSION}`);
});

test('names no session for an address whose s is out of its form: 22 characters of base64url alone', () => {
    const refused = ['', '?s=', `?s=${SESSION.slice(1)}`, `?s=${SESSION}A`, `?s=${SESSION.slice(1)}+`, `?s=${SESSION.slice(1)}%2F`, `?s=${SESSION}%0A`, '?s=<script>alert(1)</script>', `?S=${SESSION}`];
    assert.deepEqual(refused.map(appLink), refused.map(() => null));
});

test('is a page apart from the site\'s, never indexed, with no script or style of its own inline', () => {
    assert.ok(!SITE_ROUTES.includes('/open/'));
    assert.ok(html.includes('<meta name="robots" content="noindex" />'));
    assert.ok(html.includes('<script type="module" src="/open/open.js"></script>') && html.includes('<link rel="stylesheet" href="/open/open.css" />'));
    assert.equal(html.match(/<script/g).length, 1);
    assert.ok(!html.includes('<style') && !html.includes(' style=') && !html.includes('crossbind://'));
});

test('shows a phone without the crossbind app the App Store\'s banner, which leads to the store and carries nothing of the session', () => {
    assert.deepEqual(html.match(/<meta name="apple-itunes-app"[^>]*>/g), [`<meta name="apple-itunes-app" content="app-id=${APP_STORE_ID}" />`]);
});

test('comes with a policy that lets it ask nothing of any server or be framed, and sends its address on with no link', () => {
    assert.deepEqual(ruleOf('/open/*'), [
        "Content-Security-Policy: default-src 'none'; script-src 'self'; style-src 'self'; img-src 'self'; base-uri 'none'; form-action 'none'; frame-ancestors 'none'",
        'Referrer-Policy: no-referrer',
    ]);
});

test('Apple\'s association file names the crossbind app, by its Team ID and its one bundle id on iOS and macOS, for /open/ alone', () => {
    const association = JSON.parse(readFileSync(new URL(`../public${ASSOCIATION}`, import.meta.url), 'utf8'));
    assert.deepEqual(association, { applinks: { details: [{ appIDs: ['7ZZLDWBUVT.dev.crossbind.app'], components: [{ '/': '/open/*' }] }] } });
});

test('Android\'s assetlinks.json names the crossbind app, by its package and every certificate that signs it: Play App Signing\'s three and its upload key\'s', () => {
    const statements = JSON.parse(readFileSync(new URL(`../public${STATEMENTS}`, import.meta.url), 'utf8'));
    assert.deepEqual(statements, [{
        relation: ['delegate_permission/common.handle_all_urls'],
        target: {
            namespace: 'android_app',
            package_name: 'dev.crossbind.app',
            sha256_cert_fingerprints: [
                '4F:15:02:71:B2:C4:8D:C6:BB:0D:54:CB:E0:29:60:FF:42:DD:E9:D3:64:2B:27:50:03:EA:19:42:D0:19:AC:04',
                'CD:11:A5:AD:8D:D9:70:3D:B8:87:B0:F7:77:BA:14:CA:71:52:F0:80:50:31:3C:B6:62:47:07:8B:76:37:88:22',
                '62:3D:ED:A5:99:E2:33:17:7B:8C:61:3C:6A:80:D2:80:61:F1:E4:7B:65:77:47:95:C7:38:8D:A1:25:88:48:4A',
                '2D:8A:92:03:0E:C4:D8:77:0B:1F:8C:AA:FB:03:CE:45:83:DC:02:4C:40:DF:3F:7F:43:07:CC:AF:91:EC:CF:E3',
            ],
        },
    }]);
});

for (const [file, path] of [['Apple\'s association file', ASSOCIATION], ['Android\'s assetlinks.json', STATEMENTS]]) {
    test(`${file} is served as JSON, under a rule of _headers that no other rule meets`, () => {
        assert.deepEqual(ruleOf(path), ['Content-Type: application/json', 'Cache-Control: public, max-age=3600']);
        assert.deepEqual(rulePaths(headers).filter((rule) => takes(rule, path)), [path]);
    });

    test(`${file} is served with no redirect: no rule of _redirects takes its path`, () => {
        const redirects = readFileSync(new URL('../public/_redirects', import.meta.url), 'utf8');
        assert.deepEqual(rulePaths(redirects).filter((rule) => takes(rule, path)), []);
    });
}
