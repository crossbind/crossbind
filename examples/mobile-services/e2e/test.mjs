import assert from 'node:assert/strict';
import { setImmediate } from 'node:timers/promises';

let launchId = 0;

// Bundle the page and real extension. Replace the device host and, for client-side
// extensions, the provider SDK. Tests need no accounts or developer .env file.
export async function launch(t, build, parseHTML, sdk, page, respond, { platform = 'ios', provider } = {}) {
    const { output } = await build({
        root: page,
        configFile: false,
        envDir: false,
        logLevel: 'error',
        plugins: [{
            name: 'test-device',
            enforce: 'pre',
            resolveId(id) {
                if (id === '/crossbind.js') return '\0device';
                if (id === provider?.id) return '\0provider';
            },
            load(id) {
                if (id === '\0device') return 'export {};';
                if (id === '\0provider') return provider.name
                    ? `export const ${provider.name} = globalThis.testProvider;`
                    : 'export default globalThis.testProvider;';
            },
        }],
        build: { write: false, modulePreload: false, rolldownOptions: { output: { codeSplitting: false } } },
    });
    const html = output.find((asset) => asset.fileName === 'index.html').source;
    const { window, document } = parseHTML(html);
    const calls = [];
    const host = {
        initNative: async () => {},
        takesMessages: true,
        async app(name, options, channel) {
            calls.push({ name, options });
            return respond(name, options, channel);
        },
    };
    Object.assign(globalThis, { document, window, Crossbind: host });
    globalThis.__crossbind_device = { platform };
    if (provider) globalThis.testProvider = provider.implementation;
    t.after(() => {
        window.dispatchEvent(new window.Event('pagehide'));
        delete globalThis.Crossbind;
        delete globalThis.__crossbind_device;
        delete globalThis.testProvider;
        delete globalThis.document;
        delete globalThis.window;
    });
    const entry = output.find((chunk) => chunk.isEntry);
    // A new page must execute the entry again even when Node has cached the same bundle.
    launchId += 1;
    await import(`data:text/javascript;base64,${Buffer.from(entry.code).toString('base64')}#${launchId}`);
    await setImmediate();

    const el = (id) => document.getElementById(id);
    const click = async (id) => {
        const button = typeof id === 'string' ? el(id) : id;
        assert.ok(button && !button.closest('[hidden], [disabled]'), 'Unavailable control ' + id);
        button.click();
        await setImmediate();
        assert.ok(!el('panel').hasAttribute('disabled'), 'Page should recover after each action');
    };
    const coverage = () => {
        const used = new Set(calls.map(({ name }) => name.split('.').at(-1)));
        const methods = Object.keys(sdk).filter((key) => typeof sdk[key] === 'function');
        assert.deepEqual([...used].sort(), methods.sort(), 'Exercise every public page method, including re-exports');
    };
    return { calls, click, el, coverage, window };
}

export async function connectProject({ calls, click, el }, initializer = 'firebase.initialize') {
    const initial = calls.length;
    await click('initialize');
    assert.equal(calls.length, initial);
    assert.match(el('status').textContent, /all four/);
    const project = { appId: 'demo', senderId: '123', projectId: 'sample', apiKey: 'example-key' };
    for (const [id, text] of Object.entries(project)) el(id).value = text;
    await click('initialize');
    assert.deepEqual(calls[initial], { name: initializer, options: project });
    assert.equal(el('workspace').hidden, false);
    assert.doesNotMatch(el('log').textContent, /example-key/);
}
