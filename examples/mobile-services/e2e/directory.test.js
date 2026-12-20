import assert from 'node:assert/strict';
import { existsSync, readFileSync } from 'node:fs';
import test from 'node:test';
import { parseHTML } from 'linkedom';
import { build } from 'vite';
import { services } from '../catalog.js';
import config from '../crossbind.config.js';
import { launch } from './test.mjs';

test('every configured service has a page, a return link and a test', () => {
    const ids = services.map(({ id }) => id);
    assert.deepEqual(ids.sort(), config.extensions.slice(1).map(({ name }) => name).sort());
    for (const id of ids) {
        const html = readFileSync('services/' + id + '/index.html', 'utf8');
        const { document } = parseHTML(html);
        assert.equal(document.querySelector('header a').getAttribute('href'), '../../index.html');
        assert.ok(existsSync('e2e/' + id + '.test.js'));
    }
});

for (const platform of ['ios', 'android']) {
    test(platform + ' directory filters services without starting a provider', async (t) => {
        const { el, calls, window } = await launch(t, build, parseHTML, {}, '.', assert.fail, { platform });
        const ids = services.filter(({ id }) => platform === 'ios' || id !== 'apple-sign-in').map(({ id }) => id);
        const links = () => Array.from(el('list').children, link => link.getAttribute('href'));
        assert.deepEqual(links(), ids.map(id => './services/' + id + '/index.html'));
        const search = text => {
            el('search').value = text;
            el('search').dispatchEvent(new window.Event('input'));
        };
        search(' PaymentSheet ');
        assert.deepEqual(links(), ['./services/stripe/index.html']);
        el('categories').children[1].click();
        assert.equal(el('empty').hidden, false);
        search('haptic');
        assert.deepEqual(links(), ['./services/haptics/index.html']);
        el('reset').click();
        assert.equal(links().length, ids.length);
        assert.equal(calls.length, 0);
    });
}
