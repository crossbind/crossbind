import { runInNewContext } from 'node:vm';

// Use only the controls in the packaged page and no network APIs.
export function screen(html, script, wasm) {
    const events = {};
    const buttons = [];
    const element = () => ({
        focus() { document.activeElement = this; this.onfocus?.(); },
        click() { this.onclick(); },
    });
    const ids = {};
    for (const [tag, id] of html.matchAll(/<\w+ id="([^"]+)"[^>]*>/g)) ids[id] = { ...element(), hidden: tag.includes(' hidden') };
    ids.films.appendChild = button => buttons.push(button);
    const scripts = [];
    const document = {
        body: { appendChild: element => scripts.push(element) },
        currentScript: { src: 'file:///tv.js', hasAttribute: key => html.includes('<script ' + key + ' ') },
        getElementById: id => ids[id],
        createElement: element,
        addEventListener: (event, handler) => { events[event] = handler; },
    };
    const host = {
        document, WebAssembly: wasm, atob, TextEncoder, TextDecoder, URL, performance, crypto, setTimeout, clearTimeout,
        location: { href: 'file:///index.html' },
    };
    host.self = host.window = host;
    runInNewContext(script, host);
    async function load(source) {
        document.currentScript = scripts[0];
        runInNewContext(source, host);
        await scripts[0].onload();
    }
    function press(key, repeat = false) {
        let handled = false;
        const code = typeof key === 'number' ? { keyCode: key, key: 'Unidentified' } : { key };
        events.keydown({ ...code, repeat, preventDefault() { handled = true; } });
        return handled;
    }
    return { document, ids, buttons, press, events, scripts, load };
}
