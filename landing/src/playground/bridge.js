// Everything arriving over this port is untrusted, including requests that
// look like calls from the bundled native-ui library. Keep this device's
// simulated controls separate from clipboard, accounts, files and the network.
const allowed = new Set([
    'native-ui.actions', 'native-ui.list', 'native-ui.sheet', 'native-ui.update',
    'native-ui.controls', 'native-ui.bars', 'native-ui.keyboard', 'native-ui.dismiss',
    'native-ui.feedback',
]);

function safeOptions(name, options) {
    if (!allowed.has(name) || !options || typeof options !== 'object') throw new Error('Unsupported Playground operation.');
    if (name === 'native-ui.update' && options.type !== 'sheet') throw new Error('Only sheets can be updated.');
    // The host can load images in rich rows. Accept text, plain choices and
    // form fields only, and never pass arbitrary CSS colours to the host.
    const json = JSON.stringify(options, (key, value) => {
        if (['src', 'parts', '__proto__'].includes(key) || (Array.isArray(value) && value.length > 500)) {
            throw new Error('Unsupported Playground content.');
        }
        return value;
    });
    if (json.length > 65536) throw new Error('Playground call too large.');
    const copy = JSON.parse(json);
    if (copy.accent && ![copy.accent.color, copy.accent.colorDark ?? '#000000'].every((color) => /^#[\da-f]{6,8}$/i.test(color))) {
        throw new Error('Invalid accent colour.');
    }
    return copy;
}

export function connectGuest(port, app, log) {
    const calls = new Map();
    let logs = 0;
    port.onmessage = async ({ data }) => {
        const { type, id, name, options, stream, text } = data ?? {};
        if (type === 'log' && typeof text === 'string' && logs++ < 500) {
            log(['warn', 'error'].includes(stream) ? stream : 'log', text.slice(0, 4000));
            return;
        }
        if (!Number.isSafeInteger(id)) return;
        if (type === 'abort') {
            calls.get(id)?.abort();
            return;
        }
        if (type !== 'call' || calls.has(id)) return;
        const controller = new AbortController();
        try {
            if (!app || calls.size >= 16) throw new Error('Native UI unavailable.');
            calls.set(id, controller);
            const value = await app(name, safeOptions(name, options), {
                signal: controller.signal,
                onMessage: (message) => port.postMessage({ id, type: 'event', message }),
            });
            port.postMessage({ id, type: 'result', value });
        } catch (error) {
            port.postMessage({ id, type: 'error', error: error.message });
        } finally {
            calls.delete(id);
        }
    };
    return () => {
        port.close();
        for (const controller of calls.values()) controller.abort();
    };
}
