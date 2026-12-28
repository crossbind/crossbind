const runtime = (globalThis.browser ?? globalThis.chrome).runtime;
async function add(a, b) {
    const response = await fetch(runtime.getURL('add.wasm'));
    if (!response.ok) throw new Error('Cannot read add.wasm');
    const { instance } = await WebAssembly.instantiate(await response.arrayBuffer());
    return instance.exports.add(a, b);
}

runtime.onMessage.addListener((message, sender, reply) => {
    if (message?.type !== 'add') return;
    const { a, b } = message;
    if (![a, b].every(n => Number.isInteger(n) && n >= 0) || a + b > 0x7fffffff) {
        reply({ error: 'Expected nonnegative integers with a signed 32-bit sum' });
        return;
    }
    add(a, b).then(value => reply({ value }), error => reply({ error: error.message }));
    return true;
});
