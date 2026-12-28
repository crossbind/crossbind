import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { test } from 'node:test';
import { previewFiles } from '../preview.mjs';
import { previewUrl } from '../src/components/previewUrl.js';
import nativeUI from '../src/guide/pages/native-ui.js';
import { renderBlocks } from '../src/llms/markdown.js';
import lab from '../src/pages/lab.js';

test('the site builds all studios with their own entries and one shared device host', async () => {
    const files = await previewFiles();
    assert.ok(files.get('/preview/host.js').includes('__crossbind_page_api'));
    const favicon = readFileSync(new URL('../public/favicon.svg', import.meta.url), 'utf8');
    const paths = (svg) => Array.from(svg.matchAll(/<path d="([^"]+)"/g), ([, path]) => path);
    assert.equal(paths(favicon).length, 2);
    for (const base of [lab.demo.href, '/preview/notes/', '/preview/catalog/', '/preview/playground/', '/preview/share/']) {
        const config = JSON.parse(files.get(base + 'config.json'));
        assert.equal(config.base, base);
        assert.equal(config.entry, base + 'app/');
        assert.equal(Boolean(config.playground), base === '/preview/playground/');
        assert.equal(Boolean(config.shared), base === '/preview/share/');
        const languages = JSON.parse(files.get(base + 'languages.json'));
        assert.equal(languages.includes('tr'), base === lab.demo.href || base === '/preview/catalog/');
        for (const name of ['index.html', 'studio.js', 'studio.css', 'ios.css', 'android.css', 'desktop.css', 'controls.css']) {
            assert.ok(files.has(base + name));
        }
        const brand = files.get(base + 'index.html').split('<div class="brand">')[1].split('</svg>')[0];
        assert.deepEqual(paths(brand), paths(favicon));
        const fonts = Array.from(files.get(base + 'studio.css').matchAll(/url\(([^)]+\.woff2)\)/g), ([, name]) => name);
        assert.equal(files.get(base + 'studio.css').includes('body.docked'), Boolean(config.playground));
        assert.ok(fonts.length);
        for (const name of fonts) assert.equal(files.get(base + name).toString('ascii', 0, 4), 'wOF2', name);
        const html = files.get(config.entry + 'index.html');
        assert.match(html, /<script src="\/preview\/host\.js"><\/script>/);
        assert.match(html, /<script type="module"/);
        for (const [, url] of html.matchAll(/(?:src|href)="([^"]+)"/g)) assert.ok(files.has(url), url);
    }
    assert.ok([...files.keys()].every(path => (path.startsWith('/share/') || path.startsWith('/preview/')) && !path.startsWith('/preview/samples/')));
});

test('device links keep the selected app, menu and language when embedded and in a new tab', () => {
    assert.deepEqual(lab.demo, { name: lab.title, href: '/preview/lab/' });
    for (const platform of ['ios', 'macos']) {
        const params = { platform, lang: 'tr' };
        assert.equal(previewUrl({ ...params, demo: lab.demo }), `/preview/lab/?lang=tr#${platform}`);
        const demo = { name: 'Catalog', href: '/preview/catalog/' };
        assert.equal(previewUrl({ ...params, demo, embed: true }), `/preview/catalog/?embed=1&lang=tr#${platform}`);
        assert.equal(previewUrl({ ...params, demo, menu: true }), `/preview/catalog/?menu=1&lang=tr#${platform}`);
        assert.equal(previewUrl({ ...params, demo, menu: true, embed: true }), `/preview/catalog/?embed=1&menu=1&lang=tr#${platform}`);
    }
});

test('each runnable native forms snippet names the matching Playground example', () => {
    const examples = nativeUI.blocks.filter(({ demo }) => demo);
    assert.deepEqual(examples.map(({ demo }) => [demo.name, demo.sample]), [
        ['sheet.present', 'native-form'], ['actions.show', 'field-notes'], ['controls.mount', 'tabs'],
    ]);
    for (const { type, code, demo } of examples) {
        assert.equal(type, 'code');
        assert.ok(code.includes(demo.name + '('));
        assert.equal(previewUrl({ demo, lang: 'de', platform: 'ios', embed: true }),
            `/preview/playground/?embed=1&example=${demo.sample}&lang=de#ios`);
    }
    assert.ok(nativeUI.blocks.some(({ code }) => code?.includes('crossbind app preview --web')));
});

test('Lab opens on the browser command and reserves sign-in and the QR code for devices', () => {
    const { tabs } = lab.blocks.find(({ type }) => type === 'tabs');
    const [browser, local, cloud] = tabs;
    const commands = (tab) => tab.blocks.filter(({ type }) => type === 'code').map(({ code }) => code);
    assert.deepEqual(commands(browser), ['npx crossbind app preview --web']);
    assert.deepEqual(commands(local), ['npx crossbind login', 'npx crossbind app preview']);
    assert.deepEqual(commands(cloud), ['npx crossbind login', 'npx crossbind app preview --cloud']);

    // The Markdown page flattens the tabs. Its first instructions must work without an account too.
    const [intro, network, snapshot] = renderBlocks(lab.blocks).split(/^#### (?:Local network|Cloud snapshot)$/m);
    assert.doesNotMatch(intro, /crossbind login|QR code|same account/);
    assert.match(intro, /crossbind app preview --web/);
    for (const mode of [network, snapshot]) assert.match(mode, /crossbind login[\s\S]*QR code/);
});
