// No interaction with the page. The test reports its own results to the loopback server.
(async () => {
    const api = (globalThis.browser ?? globalThis.chrome).runtime;
    const call = (language, value) => api.sendMessage({
        type: 'bindings', language, value, text: 'İzmir ✓', bytes: [1, 0, 255],
    });
    const post = async (path, value) => {
        const response = await fetch(path, { method: 'POST', body: JSON.stringify(value) });
        if (!response.ok) throw new Error('Failed test step ' + path);
    };
    const run = async () => {
        await post('damage');
        const failure = await call('cpp', 84);
        await post('restore');
        const [cpp, rust] = await Promise.all([call('cpp', 84), call('rust', 84)]);
        const cppError = await call('cpp', 3);
        const rustError = await call('rust', 3);
        const sum = await api.sendMessage({ type: 'add', a: 19, b: 23 });
        const bad = await api.sendMessage({ type: 'add', a: 19, b: -1 });
        const id = api.id;
        const protocol = new URL(api.getURL('')).protocol;
        return { id, protocol, failure, cpp, rust, cppError, rustError, sum, bad };
    };
    try {
        await post('result', await run());
        // Leave the worker or non-persistent event page idle until it shuts down.
        await new Promise(resolve => setTimeout(resolve, 45000));
        await post('result', await run());
    } catch (error) {
        await post('result', { error: error.message });
    }
})();
