import { test } from 'node:test';
import assert from 'node:assert/strict';
import { appSandbox, appSource, isolatedDocument } from '../shared/app-source.js';
import { starters } from '../shared/starters.js';

test('an app is told of its own forms, and sends none', () => {
    const files = starters['reading-log'];
    // Chromium tells a page nothing of a submit in a frame without allow-forms: the page's own handler never runs.
    assert.deepEqual(appSandbox.split(' ').sort(), ['allow-forms', 'allow-scripts']);
    assert.ok(isolatedDocument(files).includes(`<iframe title="App" sandbox="${appSandbox}"`));
    assert.match(appSource(files), /Content-Security-Policy" content="[^"]*form-action 'none'/);
});
