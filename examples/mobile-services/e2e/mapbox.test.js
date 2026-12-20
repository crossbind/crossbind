import assert from 'node:assert/strict';
import test from 'node:test';
import { parseHTML } from 'linkedom';
import { build } from 'vite';
import * as sdk from '@crossbind/extension-mapbox/page';
import { launch } from './test.mjs';

test('Mapbox creates a visible map, handles load errors, recenters and releases the canvas', async (t) => {
    let options, view, visible;
    let removed = 0;
    const events = {};
    class DemoMap {
        constructor(input) {
            options = input;
            visible = !input.container.closest('[hidden]');
        }
        on(name, callback) { events[name] = callback.bind(this); }
        jumpTo(next) { view = next; }
        remove() { removed++; }
    }
    const { click, el, window } = await launch(t, build, parseHTML, sdk, 'services/mapbox', assert.fail, {
        provider: { id: 'mapbox-gl', implementation: { Map: DemoMap } },
    });
    assert.deepEqual(Object.keys(sdk), ['createMap']);
    el('token').value = 'sk.private';
    await click('create');
    assert.equal(options, undefined);
    assert.equal(el('viewport').hidden, true);
    el('token').value = 'pk.sample';
    el('lat').value = '90';
    await click('create');
    assert.equal(options, undefined);
    el('lat').value = '41.01';
    await click('create');
    assert.equal(visible, true);
    assert.equal(options.container, el('map'));
    assert.equal(el('viewport').hidden, false);
    assert.equal(options.accessToken, 'pk.sample');
    assert.equal(options.style, 'mapbox://styles/mapbox/streets-v12');
    assert.deepEqual(options.center, [28.98, 41.01]);
    events.load();
    assert.equal(el('state').textContent, 'Explore the city');
    await click('reset');
    assert.deepEqual(view, { center: [28.98, 41.01], zoom: 12, bearing: 0, pitch: 0 });
    events.error(new Error('pk.sample'));
    assert.equal(el('state').textContent, 'Map error');
    await click('close');
    assert.equal(removed, 1);
    await click('create');
    window.dispatchEvent(new window.Event('pagehide'));
    assert.equal(removed, 2);
    assert.doesNotMatch(el('log').textContent, /pk\.sample|sk\.private/);
});
