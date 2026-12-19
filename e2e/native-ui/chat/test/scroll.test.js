import assert from 'node:assert/strict';
import { test } from 'node:test';
import { readFile } from 'node:fs/promises';
import { webkit } from '@playwright/test';
import { build } from 'vite';

test('a short landscape keyboard viewport keeps the composer visible and restores the header', async (t) => {
    const browser = await webkit.launch({ executablePath: process.env.WEBKIT_EXECUTABLE });
    t.after(() => browser.close());
    const page = await browser.newPage({ viewport: { width: 720, height: 360 } });
    const html = await readFile(new URL('../index.html', import.meta.url), 'utf8');
    await page.setContent(html.slice(html.indexOf('<section'), html.indexOf('<script')));
    await page.addStyleTag({ content: await readFile(new URL('../src/style.css', import.meta.url), 'utf8') });
    await page.locator('#composer input').evaluate((input) => { input.disabled = false; });
    await page.fill('#composer input', 'Draft42');
    await page.evaluate(() => {
        document.documentElement.toggleAttribute('data-keyboard', true);
        document.querySelector('#chat').style.height = '97px';
    });
    assert.equal(await page.isVisible('#chat header'), false);
    const bar = await page.locator('#composer').boundingBox();
    assert.ok(bar.y > 0 && bar.y + bar.height <= 97);
    await page.evaluate(() => { document.querySelector('#chat').style.height = ''; });
    assert.ok(await page.isVisible('#chat header'));
    assert.equal(await page.inputValue('#composer input'), 'Draft42');
});

test('the transcript restores older pages, holds position on arrival and reveals the latest sent message', async (t) => {
    const browser = await webkit.launch({ executablePath: process.env.WEBKIT_EXECUTABLE });
    t.after(() => browser.close());
    const page = await browser.newPage({ viewport: { width: 402, height: 874 } });
    const result = await build({
        configFile: false,
        root: new URL('../', import.meta.url).pathname,
        logLevel: 'error',
        build: { write: false, lib: { entry: 'src/transcript.js', name: 'transcript', formats: ['iife'] } },
    });
    await page.setContent('<section class="screen"><main id="transcript"></main></section>');
    await page.addStyleTag({ content: await readFile(new URL('../src/style.css', import.meta.url), 'utf8') });
    await page.addScriptTag({ content: result[0].output[0].code });
    await page.evaluate(() => {
        const scroller = document.querySelector('main');
        const chat = {
            length: 2000,
            at: (id) => ({ id, author: id % 2 ? 'me' : 'them', type: 'text', text: 'message ' + id + ' long'.repeat(id % 20) }),
            today: () => 0,
            dayOf: () => 0,
            timeOf: () => 0,
        };
        globalThis.fixture = { scroller, chat, list: globalThis.transcript(scroller, chat) };
    });
    await page.waitForFunction(() => globalThis.fixture.scroller.scrollHeight > 8000);
    await page.evaluate(() => { globalThis.fixture.scroller.scrollTop = -6500; });
    await page.waitForFunction(() => {
        const { scroller } = globalThis.fixture;
        return !scroller.firstElementChild.childElementCount && document.elementFromPoint(200, 420)?.closest('.row');
    });
    const position = await page.evaluate(() => {
        const { scroller, chat, list } = globalThis.fixture;
        chat.length += 1;
        list.arrived();
        return scroller.scrollTop;
    });
    assert.equal(position, -6500);
    await page.evaluate(() => { globalThis.fixture.scroller.scrollTop = 0; });
    await page.waitForFunction(() => document.querySelector('main').textContent.includes('message 2000'));
    await page.evaluate(() => {
        const { scroller, chat, list } = globalThis.fixture;
        scroller.scrollTop = -6000;
        chat.length += 1;
        list.sent();
    });
    await page.waitForFunction(() => globalThis.fixture.scroller.scrollTop === 0);
    assert.deepEqual(await page.locator('.page').first().locator('p').allTextContents(),
        ['message 2000', 'message 2001 long']);
    assert.ok(await page.locator('.row').count() < 200);
});
