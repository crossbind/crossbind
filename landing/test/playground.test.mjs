import { test } from 'node:test';
import assert from 'node:assert/strict';
import { createHash } from 'node:crypto';
import { readFileSync } from 'node:fs';
import { SITE_ROUTES } from '../src/site-pages.js';
import { ACCOUNT_URL, API_URL, loginUrl } from '../src/playground/client.js';
import { fromFrame, previewLine } from '../src/playground/preview.js';
import { exampleGroups } from '../src/playground/exampleGroups.js';
import { SAMPLE_LIST } from '../../tooling/learn/src/sampleList.js';
import { connectGuest } from '../src/playground/bridge.js';
import PLAYGROUND_PAGE from '../src/pages/playground.js';
import { LIMITS } from '../../tooling/playground/compiler/sandbox.js';
import { sampleProject } from '../../scripts/site/build-example-demos.mjs';

const html = readFileSync(new URL('../../tooling/learn/src/sandbox.html', import.meta.url), 'utf8');
const headers = readFileSync(new URL('../public/_headers', import.meta.url), 'utf8');
const script = html.slice(html.indexOf('<script>') + '<script>'.length, html.indexOf('</script>'));
const scriptHash = `'sha256-${createHash('sha256').update(script, 'utf8').digest('base64')}'`;
const headerPolicy = headers.split('\n').map((line) => line.trim()).find((line) => line.startsWith('Content-Security-Policy: sandbox'));
const ruleOf = (path) => headers.match(new RegExp(`^${path.replaceAll('.', '\\.')}\\n((?: {2}.+\\n?)+)`, 'm'))?.[1].trim();

test('the sandbox page runs its one inline script by hash, in its own policy and in the header', () => {
    assert.equal(html.match(/<script/g).length, 1);
    assert.ok(html.includes(`script-src ${scriptHash} blob:`), 'the meta policy names the script hash');
    assert.ok(headerPolicy.includes(`script-src ${scriptHash} blob:`), 'the header policy names the script hash');
});

test('the sandbox header keeps visitor code in an opaque origin with no way out, even on its own', () => {
    assert.match(headerPolicy, /^Content-Security-Policy: sandbox allow-scripts; /);
    assert.doesNotMatch(headerPolicy, /allow-same-origin|allow-top-navigation|allow-popups|allow-forms|allow-modals/);
    assert.match(headerPolicy, /default-src 'none'/);
    assert.doesNotMatch(headerPolicy, /connect-src|img-src|frame-src/);
    assert.match(headerPolicy, /frame-ancestors 'self'/);
});

test('Cloudflare Pages serves the sandbox page at /playground/sandbox, so that path has the same headers', () => {
    assert.ok(ruleOf('/playground/sandbox.html').includes(headerPolicy));
    assert.equal(ruleOf('/playground/sandbox'), ruleOf('/playground/sandbox.html'));
});

test('the playground is a page of the site, so it is prerendered and in the sitemap', () => {
    assert.ok(SITE_ROUTES.includes('/playground/'));
});

test('the page names the time and memory a compile gets in the sandbox', () => {
    const text = JSON.stringify(PLAYGROUND_PAGE);
    assert.ok(text.includes(`${LIMITS.wallMs / 1000} seconds`));
    assert.ok(text.includes(`${LIMITS.dataBytes / 1024 ** 3} GB of memory`));
});

test('until the first run the console says what a compile gets and links Privacy', () => {
    const intro = PLAYGROUND_PAGE.intro.join(' ');
    assert.ok(intro.includes(`${LIMITS.wallMs / 1000} seconds`));
    assert.ok(intro.includes(`${LIMITS.dataBytes / 1024 ** 3} GB of memory`));
    assert.ok(intro.includes('](/privacy/)'));
});

const source = (path) => readFileSync(new URL(path, import.meta.url), 'utf8');

test('the playground always opens in the Turbo look and nothing leads to the modern one', () => {
    assert.match(source('../src/playground/PlaygroundPage.jsx'), /^const SKIN = 'turbo';$/m);
    assert.ok(!source('../src/playground/TurboBar.jsx').includes('Modern view'));
    assert.ok(!source('../src/sections/Hero.jsx').includes('skin='));
    assert.ok(!source('../index.html').includes('data-playground-skin'));
});

test('one picker keeps the same commands in place for console and app projects', () => {
    const bar = source('../src/playground/TurboBar.jsx');
    assert.deepEqual([...bar.matchAll(/<Menu id="([^"]+)"/g)].map(([, id]) => id), ['turbo-file-menu', 'turbo-examples-menu']);
    assert.ok(bar.indexOf('onClick={running ? onStop : onRun}') < bar.indexOf('onClick={onPreview}'));
    assert.match(bar, /!app && <button[^>]+disabled=\{busy\} onClick=\{\(\) => choose\(onAddPackage\)\}/);
    assert.match(bar, /\{app && \(\s*<button[^>]*onClick=\{onPreview\}/);
});

test('the picker searches both groups by localized title, English name, package and linked id', () => {
    const lang = { t: (word) => ({ Apps: 'Uygulamalar', Console: 'Konsol', 'To-do list': 'Yapılacaklar' })[word] ?? word };
    const apps = [
        { id: 'todo', title: 'To-do list', project: { packages: [] } },
        { id: 'counter', title: 'Counter', project: { packages: [] } },
    ];
    const samples = SAMPLE_LIST.map(({ id, title, packages }) => ({ id, title, project: { packages } }));
    const groups = (query) => exampleGroups(apps, samples, query, lang);
    const ids = (query) => groups(query).flatMap(group => group.entries.map(entry => entry.id));
    assert.deepEqual(groups('').map(group => group.title), ['Uygulamalar', 'Konsol']);
    assert.deepEqual(ids(' '), [...apps, ...samples].map(sample => sample.id));
    assert.deepEqual(ids('yapılacak'), ['todo']);
    assert.deepEqual(ids('YAPILACAKLAR'), ['todo']);
    assert.deepEqual(ids('to-do'), ['todo']);
    assert.deepEqual(ids('todo'), ['todo']);
    assert.deepEqual(ids('uygulamalar'), ['todo', 'counter']);
    assert.deepEqual(ids('Konsol SQLite3'), ['library', 'capi', 'wrapper', 'sqlite']);
    assert.equal(ids('SQLite')[0], 'sqlite');
    assert.deepEqual(ids('C++ Rust'), ['hero']);
    assert.deepEqual(groups('unknown example'), []);
});

test('device code executes in an opaque frame without network, forms or same-origin permission', () => {
    const page = source('../src/playground/DeviceOutput.js');
    assert.ok(page.includes("frame.setAttribute('sandbox', 'allow-scripts')"));
    assert.ok(page.includes('frame.srcdoc = documentSource;'));
    const guest = source('../src/playground/guest.html');
    assert.match(guest, /default-src 'none';/);
    assert.match(guest, /form-action 'none'/);
    assert.doesNotMatch(guest, /https?:|'unsafe-eval'/);
});

test('only the embedded studio can log current device output, old revisions are ignored', () => {
    const studio = {};
    const origin = 'https://crossbind.dev';
    const event = { source: studio, origin, data: { type: 'crossbind:playground-log', platform: 'ios', revision: 2, stream: 'log', text: '<b>hello</b>' } };
    assert.equal(fromFrame(event, studio, origin), event.data.type);
    assert.equal(fromFrame({ ...event, origin: 'null' }, studio, origin), null);
    assert.equal(fromFrame({ ...event, source: {} }, studio, origin), null);
    assert.equal(fromFrame({ ...event, source: null }, null, origin), null);
    assert.deepEqual(previewLine(event.data, 2), { text: '[ios] <b>hello</b>', stream: 'log' });
    assert.equal(previewLine(event.data, 3), null);
});

test('the guest can present a sheet and receive replies but cannot call account, network or clipboard APIs', async () => {
    const calls = [];
    const replies = [];
    const port = { postMessage: (data) => replies.push(data), close() {} };
    const dispose = connectGuest(port, async (name, options, { onMessage }) => {
        calls.push({ name, options });
        onMessage('ready');
        return 'save';
    });
    const request = (name, options = {}) => port.onmessage({ data: { type: 'call', id: 1, name, options } });
    await request('native-ui.sheet', { title: 'Memo' });
    assert.deepEqual(replies.splice(0), [{ id: 1, type: 'event', message: 'ready' }, { id: 1, type: 'result', value: 'save' }]);
    for (const name of ['preview.account', 'preview.compile', 'clipboard.readText', 'native-ui.mount', 'native-ui.update']) await request(name);
    await request('native-ui.list', { items: [{ parts: [{ type: 'image', src: 'private' }] }] });
    await request('native-ui.controls', { accent: { color: 'url(example)' } });
    assert.equal(calls.length, 1);
    assert.equal(replies.length, 7);
    assert.ok(replies.every((reply) => reply.type === 'error'));
    dispose();
});

test('the project lists crossbind.config.js with no note beside it', () => {
    const row = source('../src/playground/ProjectPanel.jsx').split('\n').find((line) => line.includes('label={CONFIG}'));
    assert.ok(row && !row.includes('note='), row);
});

test('the hero shows the hero sample in the 66 characters its code column holds; it takes no packages, having no config tab to declare them', () => {
    const { files, packages } = sampleProject('hero');
    [files['main.js'], files['native/greet.h'], files['native/math.rs']].join('\n').split('\n')
        .forEach((line) => assert.ok(line.length <= 66, line));
    assert.deepEqual(packages, []);
});

test("the package dialog's close box is a button that closes it, as Turbo Vision's was, and comes last so the search keeps the opening focus", () => {
    const dialog = readFileSync(new URL('../src/playground/PackageDialog.jsx', import.meta.url), 'utf8');
    const closeBox = dialog.search(/<button type="button" onClick=\{onClose\} aria-label=\{t\('Close'\)\} className="turbo-close"[^>]*>\s*\[<span>■<\/span>\]/);
    assert.ok(closeBox > 0);
    assert.ok(closeBox > dialog.indexOf('type="search"'));
    // Its mark lightens on the hover's green, or the green square would vanish into it.
    assert.match(readFileSync(new URL('../src/styles.css', import.meta.url), 'utf8'), /\.turbo-close:hover span \{\s*color: #55ff55;/);
});

test('on a phone the package dialog puts what a package is under its name, beside its box, and leaves the version to the desktop', () => {
    const css = readFileSync(new URL('../src/styles.css', import.meta.url), 'utf8');
    const phone = css.slice(css.indexOf('@media (max-width: 640px) {\n    .turbo-package'));
    assert.ok(phone.length < css.length);
    // A 44px column, the phone's tap target, so an added row's narrower [X] keeps its name in line with the others.
    assert.match(phone, /\.turbo-package \{\s*grid-template-columns: 44px minmax\(0, 1fr\);/);
    assert.match(phone, /\.turbo-package \.package-add \{\s*grid-row: 1 \/ span 2;\s*justify-self: center;/);
    assert.match(phone, /\.turbo-package \.package-summary \{\s*grid-column: 2;\s*grid-row: 2;/);
    assert.match(phone, /\.turbo-package \.package-version \{\s*display: none;/);
});

test('/login and /login/ lead to the account\'s page on crossbind cloud', () => {
    const rules = source('../public/_redirects').split('\n').map((line) => line.trim().split(/\s+/));

    assert.deepEqual(rules.filter(([from]) => from === '/login' || from === '/login/'), [
        ['/login', 'https://api.crossbind.dev/login', '302'],
        ['/login/', 'https://api.crossbind.dev/login', '302'],
    ]);
});

test('/device and a TV\'s /tv lead to the device page on crossbind cloud', () => {
    const rules = source('../public/_redirects').split('\n').map((line) => line.trim().split(/\s+/));

    assert.deepEqual(rules.filter(([from]) => /^\/(?:device|tv)/.test(from)), [
        ['/device', 'https://api.crossbind.dev/device', '302'],
        ['/device/', 'https://api.crossbind.dev/device', '302'],
        ['/tv', 'https://api.crossbind.dev/device', '302'],
        ['/tv/', 'https://api.crossbind.dev/device', '302'],
    ]);
});

test('the playground signs in on crossbind cloud\'s account page, which offers each way in and comes back to it, and deletes the account there', () => {
    const client = source('../src/playground/client.js');

    assert.equal(API_URL, 'https://cloud.crossbind.dev/playground');
    assert.equal(ACCOUNT_URL, 'https://cloud.crossbind.dev/login');
    assert.equal(loginUrl('en'), 'https://cloud.crossbind.dev/login?next=playground');
    assert.equal(loginUrl('tr'), 'https://cloud.crossbind.dev/login?next=playground-tr');
    assert.ok(source('../src/playground/parts.jsx').includes("{away ? t('Sign in on the playground') : t('Sign in')}"));
    assert.ok(!client.includes('delete-account'));
    assert.match(source('../src/playground/parts.jsx'), /<a href=\{ACCOUNT_URL\}[^>]*>\{t\('Delete account'\)\}<\/a>/);
});
