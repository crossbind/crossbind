import { afterEach, expect, test, vi } from 'vitest';
import { invoke, openNativeBuffer, runNative, runNativeBatch, snapshotNativeInput } from '../../app-page/index.js';

const scope = 'media.encode';
function host(fn) {
    const app = vi.fn(fn);
    globalThis.__crossbind_page_api = { app, takesMessages: true };
    return app;
}

afterEach(() => {
    delete globalThis.__crossbind_page_api;
    vi.unstubAllGlobals();
});

test('passes the exact private view to WebKit and packs shared or multiple attachments', async () => {
    vi.stubGlobal('__crossbind_token', 'frame-test');
    const frames = [];
    vi.stubGlobal('fetch', async (url, { body }) => {
        frames.push(body);
        return new Response('[0,1]');
    });
    const { callApp } = await import('../../../extensions/app/js/channel.js');
    const bytes = new Uint8Array(16386).fill(4);
    const view = bytes.subarray(1, -1);
    await callApp('test.run', { input: view });
    expect(frames[0].buffer).toBe(bytes.buffer);
    expect(frames[0].byteOffset).toBe(1);
    expect(frames[0].byteLength).toBe(16384);
    const shared = new Uint8Array(new SharedArrayBuffer(16384)).fill(7);
    await callApp('test.run', { input: shared });
    expect(frames[1].buffer).toBeInstanceOf(ArrayBuffer);
    expect(frames[1][0]).toBe(7);
    await callApp('test.run', { first: view, second: shared });
    expect(frames[2].byteLength).toBe(32768);
    expect(frames[2][16383]).toBe(4);
    expect(frames[2][16384]).toBe(7);
});

async function pageChannel(port) {
    vi.resetModules();
    vi.stubGlobal('__crossbind_token', 'frame-test');
    vi.stubGlobal('__crossbind_port', port);
    const { callApp } = await import('../../../extensions/app/js/channel.js');
    globalThis.__crossbind_page_api = { app: callApp, takesMessages: true };
}

test.each(['webkit', 'android', 'connecting'])('submits calls with and without signals in order on %s', async kind => {
    const sent = [];
    const record = text => {
        sent.push(JSON.parse(text.slice('frame-test'.length))[2][0]);
        return '[0,1]';
    };
    const port = {
        postMessage(frame) {
            const [id, , text] = frame.split('|');
            this.onmessage({ data: id + '|' + record(text) });
        },
    };
    let connect;
    if (kind === 'webkit') {
        vi.stubGlobal('window', { webkit: { messageHandlers: { crossbind: { postMessage: async text => record(text) } } } });
        await pageChannel();
    } else if (kind === 'android') {
        await pageChannel(Promise.resolve(port));
    } else {
        await pageChannel(new Promise(resolve => { connect = resolve; }));
    }
    const { signal } = new AbortController();
    const calls = [invoke('watch', {}, { signal }), invoke('start'), invoke('mark', {}, { signal }), invoke('ack')];
    connect?.(port);
    await Promise.all(calls);
    expect(sent).toEqual(['watch', 'start', 'mark', 'ack']);
});

test('cancellation does not wait for a missing Android port or send when it arrives', async () => {
    let connect;
    await pageChannel(new Promise(resolve => { connect = resolve; }));
    const controller = new AbortController();
    const pending = invoke('watch', {}, { signal: controller.signal });
    controller.abort('closed');
    await expect(pending).rejects.toBe('closed');
    const postMessage = vi.fn();
    connect({ postMessage });
    await new Promise(resolve => { setTimeout(resolve, 0); });
    expect(postMessage).not.toHaveBeenCalled();
});

test('an abort after port connection cancels the submitted call exactly once', async () => {
    let connect;
    await pageChannel(new Promise(resolve => { connect = resolve; }));
    const controller = new AbortController();
    const pending = invoke('watch', {}, { signal: controller.signal });
    const messages = [];
    const posted = new Promise(resolve => {
        connect({
            postMessage(frame) {
                const [id, , text] = frame.split('|');
                const [kind, call] = JSON.parse(text.slice('frame-test'.length));
                messages.push([kind, call]);
                if (kind === 'app') resolve(id);
                else this.onmessage({ data: id + '|[0,null]' });
            },
        });
    });
    const id = await posted;
    controller.abort('closed');
    await expect(pending).rejects.toBe('closed');
    expect(messages).toEqual([['app', expect.any(Number)], ['cancel', messages[0][1]]]);
    const port = await globalThis.__crossbind_port;
    port.onmessage({ data: id + '|[0,null]' });
});

const binary = bytes => new Response(bytes, { headers: { 'Content-Type': 'application/octet-stream' } });

test('reads bytes on the first WebKit frame and falls back to old JSON replies', async () => {
    await pageChannel();
    const input = new Uint8Array(16384);
    const urls = [];
    vi.stubGlobal('fetch', async url => {
        urls.push(url);
        return binary(Uint8Array.of(0, 255, 129));
    });
    await expect(runNative(scope, input)).resolves.toEqual(Uint8Array.of(0, 255, 129));
    expect(urls).toHaveLength(1);
    expect(new URL(urls[0]).searchParams.get('reply')).toBe('bytes');
    vi.stubGlobal('fetch', async () => new Response('[0,42]'));
    await expect(runNative(scope, input)).resolves.toBe(42);
    vi.stubGlobal('fetch', async () => new Response('[1,{"name":"Error","message":"bad input"}]'));
    await expect(runNative(scope, input)).rejects.toThrow('bad input');
    vi.stubGlobal('fetch', async url => {
        expect(new URL(url).searchParams.has('reply')).toBe(false);
        return new Response('[0,13,0]');
    });
    await expect(invoke(scope + '.run', { input }, { onMessage() {} })).resolves.toBe(13);
});

test('validates a binary group header and gives every part its own storage', async () => {
    await pageChannel();
    const inputs = [new Uint8Array(16384)];
    const bytes = Uint8Array.of(3, 0, 0, 0, 2, 0, 0, 0, 0, 0, 0, 0, 1, 0, 0, 0, 90, 91, 92);
    vi.stubGlobal('fetch', async () => binary(bytes));
    const results = await runNativeBatch(scope, inputs);
    expect(results).toEqual([Uint8Array.of(90, 91), new Uint8Array(0), Uint8Array.of(92)]);
    structuredClone(results[0], { transfer: [results[0].buffer] });
    expect([...results[2]]).toEqual([92]);
    for (const data of [[], [1, 0, 0], [0, 0, 0, 0], [255, 255, 255, 255],
        [1, 0, 0, 0, 1, 0, 0, 0], [1, 0, 0, 0, 0, 0, 0, 0, 7]]) {
        vi.stubGlobal('fetch', async () => binary(Uint8Array.from(data)));
        await expect(runNativeBatch(scope, inputs)).rejects.toThrow(/batch/);
    }
});

test('a late binary answer after abort has no result handle to redeem', async () => {
    await pageChannel();
    const controller = new AbortController();
    let respond;
    const fetch = vi.fn(() => new Promise(resolve => { respond = resolve; }));
    vi.stubGlobal('fetch', fetch);
    const pending = runNative(scope, new Uint8Array(16384), { signal: controller.signal });
    await vi.waitFor(() => expect(fetch).toHaveBeenCalledOnce());
    controller.abort();
    await expect(pending).rejects.toMatchObject({ name: 'AbortError' });
    respond(binary(Uint8Array.of(8)));
    await new Promise(resolve => { setTimeout(resolve, 0); });
    expect(fetch).toHaveBeenCalledOnce();
});

test('the Android port delivers a binary response to a frame without a result request', async () => {
    const sent = [];
    await pageChannel(Promise.resolve({
        postMessage(frame) {
            sent.push(frame);
            const header = new TextDecoder().decode(new Uint8Array(frame, 4, new DataView(frame).getUint32(0, true)));
            expect(header).toContain('&reply=bytes&');
            const bytes = new Uint8Array(7);
            new DataView(bytes.buffer).setUint32(0, Number(header.split('|')[0]), true);
            bytes.set([1, 8, 255], 4);
            this.onmessage({ data: bytes.buffer });
        },
    }));
    await expect(runNative(scope, new Uint8Array(16384))).resolves.toEqual(Uint8Array.of(1, 8, 255));
    expect(sent).toHaveLength(1);
});

test('hands the exact private range to fetch before yielding, even if the caller overwrites or transfers it', async () => {
    await pageChannel();
    const frames = [];
    vi.stubGlobal('fetch', async (url, init) => {
        frames.push({ body: init.body, request: new Request(url, init) });
        return new Response(frames.length === 1 ? '[0,9]' : '[0,"key"]');
    });
    const bytes = new Uint8Array(16386).fill(4);
    const view = bytes.subarray(1, -1);
    view.toJSON = () => { throw new Error('unexpected serialization'); };
    const running = runNative(scope, view);
    expect(frames).toHaveLength(1);
    expect(frames[0].body.buffer).toBe(bytes.buffer);
    expect(frames[0].body.byteOffset).toBe(1);
    view.fill(7);
    const opening = openNativeBuffer(scope, bytes.buffer);
    expect(frames).toHaveLength(2);
    expect(frames[1].body.buffer).toBe(bytes.buffer);
    structuredClone(bytes.buffer, { transfer: [bytes.buffer] });
    expect(await running).toBe(9);
    expect((await opening).byteLength).toBe(16386);
    const [first, second] = await Promise.all(frames.map(async frame => new Uint8Array(await frame.request.arrayBuffer())));
    expect(first.length).toBe(16384);
    expect(first.every(byte => byte === 4)).toBe(true);
    expect(second[0]).toBe(4);
    expect(second[1]).toBe(7);
});

test('keeps a private copy for shared and resizable memory and preserves pre-send cancellation', async () => {
    await pageChannel();
    const frames = [];
    vi.stubGlobal('fetch', async (url, { body }) => {
        frames.push(body);
        return new Response('[0,1]');
    });
    for (const buffer of [new SharedArrayBuffer(16384), new ArrayBuffer(16384, { maxByteLength: 32768 })]) {
        const bytes = new Uint8Array(buffer).fill(4);
        const pending = runNative(scope, bytes);
        bytes.fill(7);
        if (buffer.resizable) buffer.resize(0);
        await pending;
        expect(frames.at(-1).buffer).not.toBe(buffer);
        expect(frames.at(-1)[0]).toBe(4);
    }
    const controller = new AbortController();
    const pending = runNative(scope, new Uint8Array(16384), { signal: controller.signal });
    controller.abort(new Error('stop before sending'));
    await expect(pending).rejects.toThrow('stop before sending');
    expect(frames).toHaveLength(2);
});

test('reuses private snapshots of shared and resizable ranges across WebKit frames', async () => {
    await pageChannel();
    const frames = [];
    vi.stubGlobal('fetch', async (url, { body }) => {
        frames.push(body);
        return new Response('[0,1]');
    });
    for (const buffer of [new SharedArrayBuffer(16386), new ArrayBuffer(16386, { maxByteLength: 32768 })]) {
        const view = new Uint8Array(buffer, 1, 16384).fill(5);
        const snapshot = snapshotNativeInput(view);
        view.fill(0);
        if (buffer.resizable) buffer.resize(0);
        await Promise.all([runNative(scope, snapshot), runNative(scope, snapshot)]);
        const frame = frames.at(-1);
        expect(frame.buffer).not.toBe(buffer);
        expect(frame.buffer).toBe(frames.at(-2).buffer);
        expect(frame.byteLength).toBe(16384);
        expect(frame[0]).toBe(5);
    }
});

test('transferring the Android frame leaves the snapshot available for the next call', async () => {
    const frames = [];
    await pageChannel(Promise.resolve({
        postMessage(frame, transfer) {
            const sent = structuredClone(frame, { transfer });
            const offset = 4 + new DataView(sent).getUint32(0, true);
            frames.push(new Uint8Array(sent, offset));
            this.onmessage({ data: frames.length + '|[0,9]' });
        },
    }));
    const bytes = new Uint8Array(16386).fill(4);
    const snapshot = snapshotNativeInput(bytes.subarray(1, -1));
    bytes.fill(7);
    for (let i = 0; i < 2; i++) expect(await runNative(scope, snapshot)).toBe(9);
    for (const frame of frames) {
        expect(frame.byteLength).toBe(16384);
        expect(frame.every(value => value === 4)).toBe(true);
    }
});

test('a ready Android port packs the original range before yielding and posts in submission order', async () => {
    const size = 1024 * 1024;
    const sent = [];
    await pageChannel(Promise.resolve({
        postMessage(frame, transfer) {
            if (typeof frame === 'string') {
                sent.push('message');
                this.onmessage({ data: frame.split('|')[0] + '|[0,1]' });
                return;
            }
            const packet = structuredClone(frame, { transfer });
            const headerSize = new DataView(packet).getUint32(0, true);
            const header = new TextDecoder().decode(new Uint8Array(packet, 4, headerSize));
            const input = new Uint8Array(packet, 4 + headerSize);
            sent.push([input.length, input[0], input.at(-1)]);
            this.onmessage({ data: header.split('|')[0] + '|[0,9]' });
        },
    }));
    const source = new Uint8Array(size + 2).fill(3);
    const view = source.subarray(1, -1);
    view.toJSON = () => { throw new Error('unexpected serialization'); };
    const set = vi.spyOn(Uint8Array.prototype, 'set');
    const before = invoke('before');
    const result = runNative(scope, view);
    const inputs = set.mock.calls.map(([bytes]) => bytes).filter(bytes => bytes.byteLength === view.byteLength);
    set.mockRestore();
    expect(inputs).toHaveLength(1);
    expect(inputs[0].buffer).toBe(source.buffer);
    expect(inputs[0].byteOffset).toBe(1);
    source.fill(6);
    const whole = runNative(scope, source.buffer);
    structuredClone(source.buffer, { transfer: [source.buffer] });
    const after = invoke('after');
    expect(sent).toEqual([]);
    await expect(Promise.all([before, result, whole, after])).resolves.toEqual([1, 9, 9, 1]);
    expect(sent).toEqual(['message', [size, 3, 3], [size + 2, 6, 6], 'message']);
});

test('Android keeps pre-send cancellation and declines already owned, small, shared or resizable inputs', async () => {
    const size = 1024 * 1024;
    const postMessage = vi.fn();
    await pageChannel(Promise.resolve({ postMessage }));
    const app = globalThis.__crossbind_page_api.app;
    const bytes = new Uint8Array(size);
    expect(app.tryInputFrame(scope, bytes, true)).toBeUndefined();
    expect(app.tryInputFrame(scope, bytes.subarray(1))).toBeUndefined();
    expect(app.tryInputFrame(scope, new Uint8Array(new SharedArrayBuffer(size)))).toBeUndefined();
    expect(app.tryInputFrame(scope, new Uint8Array(new ArrayBuffer(size, { maxByteLength: 2 * size })))).toBeUndefined();
    const controller = new AbortController();
    const pending = runNative(scope, bytes, { signal: controller.signal });
    controller.abort('stopped');
    await expect(pending).rejects.toBe('stopped');
    expect(postMessage).not.toHaveBeenCalled();
});

test('a failed deferred Android transfer rejects its own call and the port remains usable', async () => {
    const size = 1024 * 1024;
    await pageChannel(Promise.resolve({
        postMessage: vi.fn().mockImplementationOnce(() => { throw new Error('closed'); })
            .mockImplementation(function () { this.onmessage({ data: '2|[0,7]' }); }),
    }));
    await expect(runNative(scope, new Uint8Array(size))).rejects.toThrow('closed');
    await expect(runNative(scope, new Uint8Array(size))).resolves.toBe(7);
});

test('snapshots a job before the Android port arrives', async () => {
    const { promise, resolve } = Promise.withResolvers();
    await pageChannel(promise);
    const bytes = new Uint8Array(16384).fill(4);
    const pending = runNative(scope, bytes);
    bytes.fill(7);
    resolve({
        postMessage(frame) {
            const offset = 4 + new DataView(frame).getUint32(0, true);
            expect(new Uint8Array(frame, offset)[0]).toBe(4);
            this.onmessage({ data: '1|[0,9]' });
        },
    });
    expect(await pending).toBe(9);
});

test('keeps small jobs inline and leaves ordinary app calls asynchronous', async () => {
    await pageChannel();
    const postMessage = vi.fn(async () => '[0,1]');
    vi.stubGlobal('window', { webkit: { messageHandlers: { crossbind: { postMessage } } } });
    const fetch = vi.fn(async () => new Response('[0,1]'));
    vi.stubGlobal('fetch', fetch);
    const bytes = new Uint8Array(16384).fill(3);
    const small = runNative(scope, bytes.subarray(1));
    const ordinary = invoke(scope + '.run', { input: bytes });
    expect(postMessage).not.toHaveBeenCalled();
    expect(fetch).not.toHaveBeenCalled();
    await Promise.all([small, ordinary]);
    expect(postMessage).toHaveBeenCalledTimes(1);
    expect(fetch).toHaveBeenCalledTimes(1);
});

test('submits one snapshot without opening a key and packs a batch in order', async () => {
    const app = host(async name => name.endsWith('.batch') ? [9, 2] : 9);
    const bytes = new Uint8Array([99, 4, 5, 98]);
    const tail = new Uint8Array([2]);
    const signal = new AbortController().signal;
    const single = runNative(scope, bytes.subarray(1, 3), { signal });
    const batch = runNativeBatch(scope, [bytes.subarray(1, 3), tail.buffer], { signal });
    bytes.fill(0);
    tail.fill(0);
    expect(await single).toBe(9);
    expect(await batch).toEqual([9, 2]);
    expect(app.mock.calls).toEqual([
        ['media.encode.run', { input: new Uint8Array([4, 5]) }, { signal, onMessage: undefined }],
        ['media.encode.batch', { input: new Uint8Array([4, 5, 2]), lengths: [2, 1] }, { signal, onMessage: undefined }],
    ]);
});

test('validates all inputs before dispatch and preserves cancellation and worker errors', async () => {
    const app = host(async () => { throw new Error('QUEUE_FULL'); });
    const bytes = new Uint8Array([3]);
    const controller = new AbortController();
    const reason = new Error('stopped');
    controller.abort(reason);
    const options = { signal: controller.signal };
    await expect(runNative(scope, bytes, options)).rejects.toBe(reason);
    await expect(runNativeBatch(scope, [bytes], options)).rejects.toBe(reason);
    await expect(runNative('', bytes)).rejects.toThrow('name');
    await expect(runNative(scope, new Uint16Array(1))).rejects.toThrow('Uint8Array');
    for (const inputs of [[], null, bytes, [bytes, new ArrayBuffer(0)], [bytes, 3], Array(2)]) {
        await expect(runNativeBatch(scope, inputs)).rejects.toThrow(TypeError);
    }
    expect(app).not.toHaveBeenCalled();
    await expect(runNative(scope, bytes)).rejects.toThrow('QUEUE_FULL');
    await expect(runNativeBatch(scope, [bytes])).rejects.toThrow('QUEUE_FULL');
    expect(bytes[0]).toBe(3);
    expect(app).toHaveBeenCalledTimes(2);
});

test('captures only the selected range before yielding and exposes no host key', async () => {
    const app = host(async name => name.endsWith('.open') ? 'private' : new Uint8Array([4, 5]));
    const bytes = new Uint8Array([3, 4, 5, 6]);
    const opening = openNativeBuffer(scope, bytes.subarray(1, 3));
    bytes.fill(0);
    const input = await opening;
    expect(app.mock.calls[0][1].input).toEqual(new Uint8Array([4, 5]));
    expect(input.byteLength).toBe(2);
    expect(input).not.toHaveProperty('key');
    expect(Object.isFrozen(input)).toBe(true);
    expect(await input.copy()).toEqual(new Uint8Array([4, 5]));
    await input.dispose();
    await input.dispose();
    expect(input.state).toBe('disposed');
    await expect(input.move()).rejects.toThrow('BUFFER_UNAVAILABLE');
    expect(app.mock.calls.map(([name]) => name)).toEqual(['media.encode.open', 'media.encode.copy', 'media.encode.dispose']);
});

test('serializes a transfer and permanently consumes the input on a worker failure', async () => {
    let fail;
    const app = host(async (name, options, { onMessage }) => {
        if (name.endsWith('.open')) return 'key';
        expect(options).toEqual({ key: 'key' });
        return new Promise((resolve, reject) => {
            fail = () => { onMessage('moved'); reject(new Error('worker')); };
        });
    });
    const input = await openNativeBuffer(scope, new ArrayBuffer(3));
    const result = input.move();
    expect(input.state).toBe('pending');
    await expect(input.move()).rejects.toThrow('BUFFER_UNAVAILABLE');
    await expect(input.copy()).rejects.toThrow('BUFFER_UNAVAILABLE');
    await expect(input.dispose()).rejects.toThrow('BUFFER_UNAVAILABLE');
    fail();
    await expect(result).rejects.toThrow('worker');
    expect(input.state).toBe('moved');
    await input.dispose();
    expect(app).toHaveBeenCalledTimes(2);
});

test('restores a refused input only when the host confirms ownership', async () => {
    let available = true;
    host(async name => {
        if (name.endsWith('.open')) return 'key';
        if (available && name.endsWith('.available')) return true;
        throw new Error('lost reply');
    });
    const input = await openNativeBuffer(scope, new Uint8Array(2));
    await expect(input.move()).rejects.toThrow('lost reply');
    expect(input.state).toBe('ready');
    available = false;
    await expect(input.move()).rejects.toThrow('lost reply');
    expect(input.state).toBe('disposed');
});

test('rejects invalid input and preserves an abort reason before admission', async () => {
    const app = host(async () => 'key');
    for (const input of [new Uint8Array(), new Uint16Array(1), [], null]) {
        await expect(openNativeBuffer(scope, input)).rejects.toThrow('Uint8Array');
    }
    await expect(openNativeBuffer('', new Uint8Array(4))).rejects.toThrow('name');
    const buffer = await openNativeBuffer(scope, new ArrayBuffer(1));
    const controller = new AbortController();
    const reason = new Error('stop');
    controller.abort(reason);
    await expect(buffer.move({ signal: controller.signal })).rejects.toBe(reason);
    expect(buffer.state).toBe('ready');
    expect(app).toHaveBeenCalledTimes(1);
    await buffer.dispose();
});
