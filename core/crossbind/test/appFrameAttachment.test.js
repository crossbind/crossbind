import { afterEach, beforeAll, expect, test, vi } from 'vitest';
import { CODEC_TAG } from '../../../extensions/app/js/codec.js';
import { installHost } from '../../../extensions/app/js/lean-host.js';

const ref = i => ({ [CODEC_TAG]: 'att', i });
const full = [['Uint8Array', 4]];
function frame(parts, options, call = '42', length = 4, name = 'example.run') {
    const message = ['app', 7, [name], [options, 1], parts];
    globalThis.__crossbind_frame(call, 'm=' + encodeURIComponent(JSON.stringify(message)), length, 1, 'app');
}

beforeAll(() => {
    installHost({ Crossbind: { getEnv: () => '', setEnv: () => 0 } }, {});
});

afterEach(() => { vi.unstubAllGlobals(); });

test('a whole native attachment passes through option decoding by identity, scoped to one call', () => {
    const app = vi.fn();
    const getBody = vi.fn();
    vi.stubGlobal('__app_call', app);
    vi.stubGlobal('__host_frame_buffer', getBody);
    const options = { input: ref(0), again: [ref(0)], plain: {}, lengths: [1, 3] };
    frame(full, options);
    frame(full, options, '43');
    expect(getBody).not.toHaveBeenCalled();
    const [call, name, decoded, id, messages, marker] = app.mock.calls[0];
    expect([call, name, id, messages]).toEqual(['42', 'example.run', 7, true]);
    expect(marker).toBeDefined();
    expect(decoded.input).toBe(marker);
    expect(decoded.again[0]).toBe(marker);
    expect(decoded.plain).not.toBe(marker);
    expect(decoded.lengths).toEqual([1, 3]);
    expect(app.mock.calls[1][5]).not.toBe(marker);
});

test('partial, multiple and typed views still use the original decoder and enforce bounds', () => {
    const app = vi.fn();
    const getBody = vi.fn(() => new Uint8Array([1, 2, 3, 4]).buffer);
    vi.stubGlobal('__app_call', app);
    vi.stubGlobal('__host_frame_buffer', getBody);
    frame([['Uint8Array', 2]], { data: ref(0) });
    frame([['Uint8Array', 1], ['Uint8Array', 3]], [ref(0), ref(1)]);
    frame([['Uint16Array', 4]], ref(0));
    expect(app.mock.calls[0][2].data).toEqual(new Uint8Array([1, 2]));
    expect(app.mock.calls[1][2]).toEqual([new Uint8Array([1]), new Uint8Array([2, 3, 4])]);
    expect(app.mock.calls[2][2]).toBeInstanceOf(Uint16Array);
    expect(() => frame([['Uint8Array', 5]], ref(0))).toThrow(RangeError);
    expect(getBody).toHaveBeenCalledTimes(4);
    for (const args of app.mock.calls) expect(args[5]).toBeUndefined();
});

test('reuses private full frames for typed views and isolates unaligned partial ranges', () => {
    const app = vi.fn();
    const body = new Uint8Array([7, 1, 2, 8]).buffer;
    vi.stubGlobal('__app_call', app);
    vi.stubGlobal('__host_frame_buffer', () => body);
    frame([['Float32Array', 4]], ref(0));
    frame([['DataView', 4]], ref(0));
    frame([['Uint8Array', 1], ['Uint16Array', 2], ['Uint8Array', 1]], ref(1));
    expect(app.mock.calls[0][2]).toBeInstanceOf(Float32Array);
    expect(app.mock.calls[0][2].buffer).toBe(body);
    expect(app.mock.calls[1][2]).toBeInstanceOf(DataView);
    expect(app.mock.calls[1][2].buffer).toBe(body);
    const partial = app.mock.calls[2][2];
    expect(partial).toBeInstanceOf(Uint16Array);
    expect(new Uint8Array(partial.buffer)).toEqual(new Uint8Array([1, 2]));
    partial[0] = 0;
    expect(new Uint8Array(body)).toEqual(new Uint8Array([7, 1, 2, 8]));
});

test('module frames request the typed array and still respect the page role', () => {
    const reply = vi.fn();
    const getBody = vi.fn(() => new Uint8Array([1, 2, 3, 4]).buffer);
    vi.stubGlobal('__host_reply', reply);
    vi.stubGlobal('__host_frame_buffer', getBody);
    const query = 'm=' + encodeURIComponent(JSON.stringify(['call', 0, ['sum'], [ref(0)], full]));
    globalThis.__crossbind_frame('77', query, 4, 2, 'other');
    expect(getBody).toHaveBeenCalledWith('77');
    expect(reply.mock.calls[0][1]).toContain('not its module');
});
