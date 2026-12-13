import { test } from 'node:test';
import assert from 'node:assert/strict';
import config from '../vite.config.js';

test('vite preview resolves a page to its own directory before the home page fallback', async () => {
    const { plugins } = config({ isPreview: true });
    const routes = plugins.find((plugin) => plugin.name === 'crossbind-preview-routes');
    let handle;
    await routes.configurePreviewServer({ middlewares: { use(fn) { handle = fn; } } });

    function redirect(url, method = 'GET') {
        let outcome;
        const response = {
            writeHead(status, headers) { outcome = [status, headers.Location]; },
            end() {},
        };
        handle({ url, method }, response, () => { outcome = 'next'; });
        return outcome;
    }

    assert.deepEqual(redirect('/lab'), [302, '/lab/']);
    assert.deepEqual(redirect('/tr/lab?demo=1&lang=tr'), [302, '/tr/lab/?demo=1&lang=tr']);
    assert.deepEqual(redirect('/tr/lab/index.html', 'HEAD'), [302, '/tr/lab/']);
    assert.deepEqual(redirect('/guide/quick-start'), [302, '/guide/quick-start/']);
    for (const url of ['/lab/', '/tr/lab/?demo=1', '/unknown', '/assets/site.css', '//example.com/lab']) {
        assert.equal(redirect(url), 'next');
    }
    assert.equal(redirect('/lab', 'POST'), 'next');
});
