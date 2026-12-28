import assert from 'node:assert/strict';
import { execFileSync } from 'node:child_process';
import { readFileSync, readdirSync } from 'node:fs';
import { before, test } from 'node:test';
import { fileURLToPath } from 'node:url';
import { screen } from './screen.mjs';

let html, script;
before(() => {
    const manifest = new URL(import.meta.resolve('crossbind/package.json'));
    const cli = fileURLToPath(new URL(JSON.parse(readFileSync(manifest, 'utf8')).bin.crossbind, manifest));
    execFileSync(process.execPath, [cli, 'build'], { cwd: import.meta.dirname, timeout: 15000 });
    const page = new URL('./dist/tv/', import.meta.url);
    assert.deepEqual(readdirSync(page).sort(), ['index.html', 'tv.js']);
    html = readFileSync(new URL('index.html', page), 'utf8');
    assert.match(html, /<script src="\.\/tv\.js">/);
    assert.doesNotMatch(html, /https?:\/\//);
    script = readFileSync(new URL('tv.js', page), 'utf8');
});

const open = wasm => screen(html, script, wasm);

test('the packaged page reports the two Wasm features independently', () => {
    assert.match(open(WebAssembly).ids.features.textContent, /SIMD available · Exceptions available/);
    const noSIMD = { validate: bytes => !bytes.includes(0xfd) && WebAssembly.validate(bytes) };
    assert.match(open(noSIMD).ids.features.textContent, /SIMD unavailable · Exceptions available/);
    const noExceptions = { validate: bytes => !bytes.includes(0x0d) && WebAssembly.validate(bytes) };
    assert.match(open(noExceptions).ids.features.textContent, /SIMD available · Exceptions unavailable/);
    assert.match(open(undefined).ids.features.textContent, /WebAssembly is unavailable/);
});

test('a broken offline loader reports the problem without disabling the remote', async () => {
    const page = wasm => screen(html.replace('<script src=', '<script data-native src='), script, wasm);
    const incomplete = page({ validate: () => true });
    assert.equal(incomplete.scripts.length, 0);
    assert.match(incomplete.ids.features.textContent, /loader is unavailable/);
    for (const [source, message] of [
        ['', /Incomplete native\.js/],
        ['window.tvWasm = "?"; window.Crossbind = { initNative() {} };', /Native check failed/],
        ['window.tvWasm = "AGFzbQEAAAA="; window.Crossbind = { initNative: () => ({ cppHalf: () => 42, rustHalf: () => 41 }) };',
            /Expected 42 from C\+\+ and Rust/],
    ]) {
        const loaded = page(WebAssembly);
        await loaded.load(source);
        assert.match(loaded.ids.features.textContent, message);
        loaded.press(39);
        loaded.press(13);
        assert.equal(loaded.ids.title.textContent, loaded.buttons[1].textContent);
        assert.equal(loaded.press(461), true);
    }
});

test('keyboard and remote navigation stop at each edge and return to the selected film', () => {
    const { document, ids, buttons, press } = open(WebAssembly);
    assert.equal(document.activeElement, buttons[0]);
    for (const [key, index] of [['ArrowRight', 1], [39, 1], [40, 3], ['ArrowDown', 3], [37, 2], ['ArrowUp', 0]]) {
        assert.equal(press(key), true);
        assert.equal(document.activeElement, buttons[index]);
    }
    press('ArrowDown');
    for (const key of ['Escape', 10009, 461]) {
        press(13);
        press('Enter', true);
        assert.equal(ids.menu.hidden, true);
        assert.equal(ids.details.hidden, false);
        assert.equal(document.activeElement, ids.back);
        assert.equal(ids.title.textContent, buttons[2].textContent);
        assert.equal(press(key), true);
        assert.equal(ids.menu.hidden, false);
        assert.equal(ids.details.hidden, true);
        assert.equal(document.activeElement, buttons[2]);
        assert.equal(press(key), false);
    }
    assert.equal(press('VolumeUp'), false);
});

test('D-pad selection survives a WebView that does not deliver focus events', () => {
    const { ids, buttons, press } = open(WebAssembly);
    // A detached Android WebView accepts focus() without dispatching onfocus.
    for (const button of buttons) button.onfocus = null;
    press('ArrowRight');
    press('ArrowDown');
    press('Enter');
    assert.equal(ids.title.textContent, buttons[3].textContent);
    press('Back');
    press('ArrowLeft');
    press('Enter');
    assert.equal(ids.title.textContent, buttons[2].textContent);
});

test('resume restores focus both in details and the menu without Wasm', () => {
    const { document, ids, buttons, events } = open(undefined);
    buttons[3].click();
    for (const target of [ids.back, buttons[3]]) {
        document.activeElement = null;
        document.hidden = true;
        events.visibilitychange();
        assert.equal(document.activeElement, null);
        document.hidden = false;
        events.visibilitychange();
        assert.equal(document.activeElement, target);
        if (target === ids.back) target.click();
    }
});
