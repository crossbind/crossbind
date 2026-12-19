import { test } from 'node:test';
import assert from 'node:assert/strict';
import { webkit } from '@playwright/test';
import { build } from 'vite';

test('WebKit restores scroll, draft, focusable screens and forward history in the retained stack', async t => {
    const browser = await webkit.launch({ executablePath: process.env.WEBKIT_EXECUTABLE });
    t.after(() => browser.close());
    const page = await browser.newPage({ viewport: { width: 390, height: 800 }, reducedMotion: 'reduce' });
    const result = await build({
        configFile: false,
        root: new URL('.', import.meta.url).pathname,
        logLevel: 'error',
        build: {
            write: false,
            lib: { entry: '../../extensions/native-ui/page.js', name: 'ui', formats: ['iife'] },
        },
    });
    await page.route('https://stack.test/', route => route.fulfill({
        contentType: 'text/html',
        body: `<main id="home">Home</main>
            <main id="editor" style="height:400px;overflow:auto" hidden>
              <input aria-label="Draft"><div style="height:2700px"></div>
            </main>
            <main id="preview" hidden>Preview</main>`,
    }));
    await page.goto('https://stack.test/');
    await page.addScriptTag({ content: result[0].output[0].code });
    await page.evaluate(async () => {
        history.replaceState({ unrelated: 7 }, '', location.href);
        globalThis.stack = globalThis.ui.navigationStack([...document.querySelectorAll('main')]);
        await globalThis.stack.push('editor');
    });
    await page.fill('input', 'Unsent note');
    await page.evaluate(async () => {
        const editor = document.getElementById('editor');
        document.activeElement.blur();
        editor.scrollTop = 620;
        await globalThis.stack.push('preview');
    });
    const current = id => page.waitForFunction(value => globalThis.stack.current === value, id, { timeout: 5000 });
    await current('preview');
    assert.equal(await page.isVisible('input'), false);
    await page.evaluate(() => globalThis.stack.back());
    await current('editor');
    assert.equal(await page.inputValue('input'), 'Unsent note');
    assert.equal(await page.locator('#editor').evaluate(element => element.scrollTop), 620);
    await page.evaluate(() => history.forward());
    await current('preview');
    await page.evaluate(() => globalThis.stack.replace('home'));
    await current('home');
    assert.equal(await page.evaluate(() => history.state.unrelated), 7);
    await page.evaluate(() => globalThis.stack.back());
    await current('editor');
    await page.evaluate(() => globalThis.stack.back());
    await current('home');
    assert.equal(await page.evaluate(() => globalThis.stack.depth), 0);
    // history.back() returns before WebKit dispatches popstate. An immediate
    // reopen should leave one editor entry with its retained draft.
    await page.evaluate(async () => {
        await globalThis.stack.push('editor');
        const popped = new Promise(resolve => addEventListener('popstate', () => resolve(), { once: true }));
        globalThis.stack.back();
        await globalThis.stack.push('editor');
        await popped;
    });
    assert.deepEqual(await page.evaluate(() => [location.hash, globalThis.stack.current, globalThis.stack.depth]),
        ['#editor', 'editor', 1]);
    assert.equal(await page.inputValue('input'), 'Unsent note');
    await page.evaluate(() => globalThis.stack.back());
    await current('home');
    assert.equal(await page.evaluate(() => globalThis.stack.depth), 0);
    await page.evaluate(() => globalThis.stack.dispose());
});
