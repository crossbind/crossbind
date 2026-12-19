import { beforeAll, describe, expect, test } from 'vitest';
import { installHost } from '../../../extensions/app/js/lean-host.js';
import { connect } from '../../../extensions/app/js/lean-client.js';

// The two sides of an app's protocol joined in one process: the page's messages reach the host directly, and so do
// the frames and results that carry bytes, as the host's byte routes take them, each with the id of the page that sent
// it, as the host's core gives it.

const points = [];
class Point {
    constructor(x) {
        this.x = x;
        this.freed = false;
        // JavaScript owns what it constructs, as embind marks it.
        this.$$ = { count: { owned: true } };
        points.push(this);
    }

    delete() {
        this.freed = true;
    }

    isDeleted() {
        return this.freed;
    }

    moved(dx) {
        return new Point(this.x + dx);
    }
}

class ColorValue {
    constructor(value) {
        this.value = value;
    }
}

// A raw pointer a member hands out, which holds a clone of its owner's handle on its count as embind-jsi gives it;
// `clones` more handles share that count.
class Anchor {
    constructor(owner, clones) {
        this.$$ = { count: { value: 1 + clones, owner } };
    }

    delete() {
        throw new Error('a raw pointer is its library\'s to free');
    }

    isDeleted() {
        return false;
    }
}

const env = { PRESET: 'machine', CROSSBIND_DATA_PATH: '/app/data' };
const fakeModule = {
    Crossbind: {
        getEnv: (key) => env[key] ?? '',
        setEnv: (key, value, overwrite) => {
            if (overwrite || !(key in env)) env[key] = value;
            return 0;
        },
    },
    Point,
    Color: { Red: new ColorValue(0), Green: new ColorValue(1) },
    add: (a, b) => a + b,
    echoArgs: (...args) => args,
    nested: { offset: 5, shifted(value) { return this.offset + value; } },
    big: (n) => n * 2n,
    xOf: (point) => point.x,
    anchorOf: (x, clones) => new Anchor(new Point(x), clones),
    same: (color) => color,
    fail: () => {
        throw Object.assign(new Error('bad input'), { code: 'E_BAD' });
    },
    sum: (bytes) => bytes.reduce((total, byte) => total + byte, 0),
    byteLengthOf: (view) => view.byteLength,
    filled: (length) => new Uint8Array(length).fill(7),
};

// As the host takes messages, which come with the token it gave the page's window and get their replies later. The page
// that sends is the window's page now, which a reload replaces.
const TOKEN = 'session-token';
const REFUSED = JSON.stringify([1, { name: 'Error', message: "crossbind: this message does not carry the page's token" }]);
let nextCall = 0;
let page = 1;
const pending = new Map();
const sent = [];
const sendAs = (from, text, role = 'app') => new Promise((resolve) => {
    sent.push(text);
    if (!text.startsWith(TOKEN)) {
        resolve(REFUSED);
        return;
    }
    const call = String(nextCall);
    nextCall += 1;
    pending.set(call, resolve);
    setImmediate(() => globalThis.__crossbind_receive(call, text.slice(TOKEN.length), from, role));
});
// A new page replaces the window's, as a reload does, and the host lets go of the one before.
const reload = () => {
    globalThis.__crossbind_gone(page);
    page += 1;
};
const transport = {
    send: (text) => sendAs(page, text),
    // As the host's byte routes answer: a request without the page's token is refused, and a frame gets its reply later.
    frame: (query, body) => new Promise((resolve, reject) => {
        requests.push('frame');
        if (new URLSearchParams(query).get('t') !== TOKEN) {
            reject(new Error("crossbind: this request does not carry the page's token"));
            return;
        }
        const call = String(nextCall);
        nextCall += 1;
        pending.set(call, resolve);
        globalThis.__crossbind_frame(call, query, body.buffer.slice(body.byteOffset, body.byteOffset + body.byteLength), page, 'app');
    }),
    result: async (query) => {
        requests.push('result');
        if (new URLSearchParams(query).get('t') !== TOKEN) throw new Error("crossbind: this request does not carry the page's token");
        return globalThis.__crossbind_result(query, new ArrayBuffer(0), page).slice().buffer;
    },
    attachBytes: 8,
    token: TOKEN,
};
const requests = [];

let m;
beforeAll(async () => {
    globalThis.__host_reply = (call, text) => {
        pending.get(call)(text);
        pending.delete(call);
    };
    installHost(fakeModule, { PRESET: 'build', DATA: '_CROSSBIND_DATA_PATH_/proj', REPLACED: 'build' });
    m = await connect(transport, { RUNTIME: '_CROSSBIND_DATA_PATH_/runtime', REPLACED: 'runtime' });
});

describe('the lean protocol of an app', () => {
    test('sends every message with the token the host gave the page', async () => {
        await m.add(1, 1);

        expect(sent.length).toBeGreaterThan(0);
        expect(sent.every((text) => text.startsWith(TOKEN))).toBe(true);
    });

    test('preserves scalar and tagged arguments on both sides of the short argument path', async () => {
        for (const size of [0, 1, 2, 7, 8, 9, 32]) {
            const args = Array.from({ length: size }, (_, i) => [null, 'ş', false, 42][i % 4]);
            expect(await m.echoArgs(...args)).toEqual(args);
        }
        for (const value of [undefined, -0, NaN, Infinity, -Infinity, 12n, [3n], { nested: [undefined] }]) {
            expect(await m.echoArgs(1, value, 2)).toEqual([1, value, 2]);
        }
        expect(await m.nested.shifted(37)).toBe(42);
    });

    test('sends short JSON argument lists unchanged and still rejects symbols before dispatch', async () => {
        const args = [null, false, true, 42, 0, -1.25, 'İstanbul 🧭', '\\n"'];
        expect(await m.echoArgs(...args)).toEqual(args);
        expect(sent.at(-1)).toBe(TOKEN + JSON.stringify(['call', 0, ['echoArgs'], args]));
        const before = sent.length;
        await expect(m.echoArgs(...args.slice(1), Symbol('end'))).rejects.toMatchObject({ name: 'DataCloneError' });
        expect(sent).toHaveLength(before);
        expect(await m.echoArgs(-0, ...args.slice(1))).toEqual([-0, ...args.slice(1)]);
        expect(await m.echoArgs(...args.slice(1), undefined)).toEqual([...args.slice(1), undefined]);
    });

    test('calls a function on the host and hands back what it returns', async () => {
        expect(await m.add(2, 3)).toBe(5);
        expect(await m.big(21n)).toBe(42n);
    });

    test('keeps an object on the host and hands the page a handle that calls it and passes back as itself', async () => {
        const point = await new m.Point(4);
        const moved = await point.moved(2);

        expect(await m.xOf(moved)).toBe(6);
        expect(points.at(-1).x).toBe(6);
    });

    test('gives an enum value one token, which goes back as the value itself', async () => {
        const red = await m.Color.Red;

        expect(await m.Color.Red).toBe(red);
        expect(red.value).toBe(0);
        expect(await m.same(red)).toBe(red);
    });

    test('rethrows a failure with the fields of its error', async () => {
        await expect(m.fail()).rejects.toMatchObject({ message: 'bad input', code: 'E_BAD' });
    });

    test('hands back a function member, awaited, as something to call or construct', async () => {
        const add = await m.add;
        const PointClass = await m.Point;
        const point = await new PointClass(3);

        expect(await add(1, 2)).toBe(3);
        expect(await m.xOf(point)).toBe(3);
    }, 1000);

    test('sends a large DataView whole', async () => {
        expect(await m.byteLengthOf(new DataView(new ArrayBuffer(64)))).toBe(64);
    });

    test('rejects a call whose frame the host refuses, with what the host answered, and goes on', async () => {
        const { frame } = transport;
        transport.frame = async () => {
            throw new Error('crossbind: bad frame');
        };
        try {
            await expect(m.sum(new Uint8Array(64))).rejects.toMatchObject({ message: 'crossbind: bad frame' });
        } finally {
            transport.frame = frame;
        }
        expect(await m.add(1, 2)).toBe(3);
    });

    test('hands one idle attachment directly to a snapshotting transport, including its exact offset', async () => {
        const input = new Uint16Array([21, 1, 2, 3, 4, 42]).subarray(1, 5);
        let range;
        const client = await connect({
            ...transport,
            snapshotsFrame: true,
            frame(query, body) {
                range = [body.buffer, body.byteOffset, body.byteLength];
                return transport.frame(query, body);
            },
        });
        const answer = client.sum(input);
        expect(range[0]).toBe(input.buffer);
        expect(range.slice(1)).toEqual([2, 8]);
        input.fill(0);
        structuredClone(input.buffer, { transfer: [input.buffer] });
        await expect(answer).resolves.toBe(10);
    });

    test('holds reentrant messages and snapshots queued frames even if their source is detached', async () => {
        const order = [];
        let release, nested;
        const wait = new Promise((resolve) => { release = resolve; });
        const client = await connect({
            ...transport,
            snapshotsFrame: true,
            send(text) {
                order.push('send');
                return transport.send(text);
            },
            frame(query, body) {
                order.push('frame');
                const answer = transport.frame(query, body);
                if (order.length > 1) return answer;
                nested = client.add(1, 2);
                return wait.then(() => answer);
            },
        });
        const input = new Uint8Array(10).fill(1);
        const first = client.sum(input);
        input.fill(2);
        const second = client.sum(input);
        input.fill(0);
        structuredClone(input.buffer, { transfer: [input.buffer] });
        await Promise.resolve();
        expect(order).toEqual(['frame']);
        release();
        expect(await Promise.all([first, nested, second])).toEqual([10, 3, 20]);
        expect(order).toEqual(['frame', 'send', 'frame']);
    });

    test('keeps a private snapshot for deferred transports, multiple views and non-fixed storage', async () => {
        for (const [snapshotsFrame, buffer, count] of [
            [false, new ArrayBuffer(8), 1],
            [true, new ArrayBuffer(8), 2],
            [true, new SharedArrayBuffer(8), 1],
            [true, new ArrayBuffer(8, { maxByteLength: 16 }), 1],
        ]) {
            const view = new Uint8Array(buffer).fill(3);
            let snapshot;
            const client = await connect({
                ...transport,
                snapshotsFrame,
                frame(query, body) {
                    snapshot = body;
                    return transport.frame(query, body);
                },
            });
            const pendingSum = client.sum(...Array(count).fill(view));
            view.fill(4);
            expect(await pendingSum).toBe(24);
            expect(snapshot.buffer).not.toBe(buffer);
            expect(snapshot).toEqual(new Uint8Array(8 * count).fill(3));
        }
    });

    test('releases the ordering barrier after a synchronous frame failure', async () => {
        const client = await connect({
            ...transport,
            snapshotsFrame: true,
            frame() { throw new Error('sync failure'); },
        });
        const first = client.sum(new Uint8Array(8));
        const next = client.add(2, 3);
        await expect(first).rejects.toThrow('sync failure');
        expect(await next).toBe(5);
    });

    test('sends a large byte array with the frame that carries it, and asks for a large result', async () => {
        requests.length = 0;
        const bytes = Uint8Array.from({ length: 64 }, (_, i) => i);

        expect(await m.sum(bytes)).toBe((63 * 64) / 2);
        const filled = await m.filled(8192);

        expect(filled).toBeInstanceOf(Uint8Array);
        expect(filled.length).toBe(8192);
        expect(filled.every((byte) => byte === 7)).toBe(true);
        expect(requests).toEqual(['frame', 'result']);
    });

    test('redeems native bytes once on the owning page and forgets them on reload', async () => {
        const owner = page + 5000;
        const handle = {};
        const answer = lengths => new Promise((resolve) => {
            const call = String(nextCall);
            nextCall += 1;
            pending.set(call, text => resolve(JSON.parse(text)));
            globalThis.__crossbind_answered(call, handle, 3, owner, true, lengths);
        });
        expect(globalThis.__crossbind_answered.bigResultBytes).toBe(4096);
        const [status, big, count] = await answer();
        expect([status, big.k, count]).toEqual([0, 'Uint8Array', 3]);
        const take = (id, from) => globalThis.__crossbind_result(`id=${id}`, new ArrayBuffer(0), from);
        expect(() => take(big.v, page)).toThrow(/no result/);
        expect(take(big.v, owner)).toBe(handle);
        expect(() => take(big.v, owner)).toThrow(/no result/);
        expect(big).not.toHaveProperty('lengths');
        const [, group] = await answer([65535, 0, 1]);
        expect(group.lengths).toEqual([65535, 0, 1]);
        expect(() => take(group.v, page)).toThrow(/no result/);
        expect(take(group.v, owner)).toBe(handle);
        expect(() => take(group.v, owner)).toThrow(/no result/);
        const [, lost] = await answer([65536]);
        globalThis.__crossbind_gone(owner);
        expect(() => take(lost.v, owner)).toThrow(/no result/);
        globalThis.__crossbind_gone(owner);
    });

    test("hands a page's large result to that page alone", async () => {
        const [, big] = JSON.parse(await transport.send(TOKEN + JSON.stringify(['call', 0, ['filled'], [8192]])));
        const other = page + 1000;
        expect(() => globalThis.__crossbind_result(`id=${big.v}`, new ArrayBuffer(0), other)).toThrow(`crossbind: no result ${big.v} waits for this page`);
        expect(globalThis.__crossbind_result(`id=${big.v}`, new ArrayBuffer(0), page)).toHaveLength(8192);
        globalThis.__crossbind_gone(other);
    });

    test("leaves a variable the process has to the build's env, lets initNative()'s replace one, and fills in the data path", () => {
        expect(env.PRESET).toBe('machine');
        expect(env.DATA).toBe('/app/data/proj');
        expect(env.RUNTIME).toBe('/app/data/runtime');
        expect(env.REPLACED).toBe('runtime');
    });

    test('frees an object the page owns once the page releases its last handle', async () => {
        const [, handle] = JSON.parse(await transport.send(TOKEN + JSON.stringify(['new', 0, ['Point'], [9]])));
        const point = points.at(-1);

        expect(point.freed).toBe(false);
        await transport.send(TOKEN + JSON.stringify(['release', 0, [], [[handle.v]]]));

        expect(point.freed).toBe(true);
    });

    test('deduplicates releases and holds an object shared by two pages until the last page goes', async () => {
        const first = page + 6000;
        const second = page + 6001;
        const shared = new Point(22);
        let drops = 0;
        shared.delete = () => { drops++; shared.freed = true; };
        fakeModule.sharedPoint = () => shared;
        try {
            const get = async from => JSON.parse(await sendAs(from, TOKEN + '["call",0,["sharedPoint"],[]]'))[1].v;
            const a = await get(first);
            const b = await get(first);
            const c = await get(second);
            await sendAs(first, TOKEN + JSON.stringify(['release', 0, [], [[a, c, a, b]]]));
            globalThis.__crossbind_gone(first);
            expect(drops).toBe(0);
            expect(JSON.parse(await sendAs(second, TOKEN + JSON.stringify(['get', c, ['x'], []])))).toEqual([0, 22]);
            globalThis.__crossbind_gone(second);
            globalThis.__crossbind_gone(second);
            expect(drops).toBe(1);
        } finally {
            delete fakeModule.sharedPoint;
            globalThis.__crossbind_gone(first);
            globalThis.__crossbind_gone(second);
        }
    });

    test.each(['release', 'close'])('drains the rest of a page after a destructor fails during %s', async mode => {
        const from = page + 6100;
        const make = async () => JSON.parse(await sendAs(from, TOKEN + '["new",0,["Point"],[9]]'))[1].v;
        const ids = [await make(), await make(), await make()];
        const [one, two, three] = points.slice(-3);
        one.delete = () => { throw Error('first failure'); };
        two.delete = () => { throw Error('second failure'); };
        if (mode === 'release') {
            const reply = JSON.parse(await sendAs(from, TOKEN + JSON.stringify(['release', 0, [], [ids]])));
            expect(reply[0]).toBe(1);
            expect(reply[1].message).toContain('first failure');
        } else {
            expect(() => globalThis.__crossbind_gone(from)).toThrow('first failure');
        }
        expect(three.freed).toBe(true);
        expect(() => globalThis.__crossbind_gone(from)).not.toThrow();
    });

    test('frees the clone of its owner a raw pointer holds once the page releases the pointer', async () => {
        const [, handle] = JSON.parse(await transport.send(TOKEN + JSON.stringify(['call', 0, ['anchorOf'], [3, 0]])));
        const owner = points.at(-1);

        await transport.send(TOKEN + JSON.stringify(['release', 0, [], [[handle.v]]]));

        expect(owner.freed).toBe(true);
    });

    test('keeps that clone while another handle shares the pointer', async () => {
        const [, handle] = JSON.parse(await transport.send(TOKEN + JSON.stringify(['call', 0, ['anchorOf'], [3, 1]])));
        const owner = points.at(-1);

        await transport.send(TOKEN + JSON.stringify(['release', 0, [], [[handle.v]]]));

        expect(owner.freed).toBe(false);
    });

    test('frees what a page held once another page replaces it', async () => {
        const handle = await new m.Point(5);
        const point = points.at(-1);

        reload();

        expect(point.freed).toBe(true);
        await expect(m.xOf(handle)).rejects.toThrow('already released');
    });

    test("keeps each window's page to its own objects, which another page's going leaves alone", async () => {
        const [, handle] = JSON.parse(await sendAs(page, TOKEN + JSON.stringify(['new', 0, ['Point'], [9]])));
        const point = points.at(-1);
        const other = page + 1000;

        const [failed, error] = JSON.parse(await sendAs(other, TOKEN + JSON.stringify(['call', 0, ['xOf'], [{ '\u0001t': 'h', v: handle.v }]])));
        await sendAs(other, TOKEN + JSON.stringify(['release', 0, [], [[handle.v]]]));
        globalThis.__crossbind_gone(other);

        expect([failed, error.message]).toEqual([1, `crossbind: object ${handle.v} was already released`]);
        expect(point.freed).toBe(false);
        expect(JSON.parse(await sendAs(page, TOKEN + JSON.stringify(['call', 0, ['xOf'], [{ '\u0001t': 'h', v: handle.v }]])))).toEqual([0, 9]);
    });
});

describe('what the host pushes to the page', () => {
    const askForPushes = (from = page) => sendAs(from, TOKEN + JSON.stringify(['events', 0, [], []]));
    // A page hears the events of the names it listens to alone.
    const listenTo = (names, from = page) => Promise.all(names.map((name) => sendAs(from, TOKEN + JSON.stringify(['listen', 0, [name], [1]]))));
    const emit = (name, json, to = null) => globalThis.__crossbind_event(name, json, false, to);

    test('holds the request for pushes until there are some, and gets the events emitted once the page asks', async () => {
        reload();
        await listenTo(['early', 'progress', 'later']);
        emit('early', '1');
        const waiting = askForPushes();
        await new Promise(setImmediate);

        emit('progress', '{"done":0.5}');

        expect(JSON.parse(await waiting)).toEqual([0, [['event', 'progress', { done: 0.5 }]]]);
        emit('later', 'null');
        expect(JSON.parse(await askForPushes())).toEqual([0, [['event', 'later', null]]]);
    });

    test('pushes a page the events of the names it listens to alone, from its listen until it lets go of them', async () => {
        reload();
        await listenTo(['heard']);
        const waiting = askForPushes();
        await new Promise(setImmediate);
        emit('unheard', '1');
        emit('heard', '2');
        expect(JSON.parse(await waiting)).toEqual([0, [['event', 'heard', 2]]]);

        await sendAs(page, TOKEN + JSON.stringify(['listen', 0, ['heard'], [0]]));
        await listenTo(['again']);
        const next = askForPushes();
        await new Promise(setImmediate);
        emit('heard', '3');
        emit('again', '4');
        expect(JSON.parse(await next)).toEqual([0, [['event', 'again', 4]]]);
    });

    test('names the event whose text is no JSON', () => {
        expect(() => emit('broken', '{')).toThrow('the event broken carries no JSON text');
    });

    test('answers null, to stop asking, the request of a page another one replaced, and keeps none of what was for it', async () => {
        await listenTo(['stale']);
        const waiting = askForPushes();
        await new Promise(setImmediate);

        reload();
        emit('stale', '1');

        expect(JSON.parse(await waiting)).toEqual([0, null]);
        await listenTo(['fresh']);
        const next = askForPushes();
        await new Promise(setImmediate);
        emit('fresh', '2');
        expect(JSON.parse(await next)).toEqual([0, [['event', 'fresh', 2]]]);
    });

    test('answers null a request another request took the place of', async () => {
        await listenTo(['now']);
        const first = askForPushes();
        await new Promise(setImmediate);
        const second = askForPushes();
        await new Promise(setImmediate);

        expect(JSON.parse(await first)).toEqual([0, null]);
        emit('now', '3');
        expect(JSON.parse(await second)).toEqual([0, [['event', 'now', 3]]]);
    });

    test('sends an event to every page that listens to it, to the one page named, or to the first in front of those that listen', async () => {
        reload();
        const other = page + 1000;
        await listenTo(['all', 'one', 'front']);
        await listenTo(['all', 'one'], other);
        const own = askForPushes();
        const others = askForPushes(other);
        await new Promise(setImmediate);

        emit('all', '1');
        expect([JSON.parse(await own), JSON.parse(await others)]).toEqual([[0, [['event', 'all', 1]]], [0, [['event', 'all', 1]]]]);
        const ownNext = askForPushes();
        const othersNext = askForPushes(other);
        await new Promise(setImmediate);
        emit('one', '2', other);
        // The page in front listens to front not, so the next in front gets it.
        emit('front', '3', [other, page]);
        expect(JSON.parse(await othersNext)).toEqual([0, [['event', 'one', 2]]]);
        expect(JSON.parse(await ownNext)).toEqual([0, [['event', 'front', 3]]]);
        globalThis.__crossbind_gone(other);
    });

    const askForHeld = (name, from = page) => sendAs(from, TOKEN + JSON.stringify(['app', 0, ['events.held'], [{ name }]]));
    // A held event goes to the page in front that asked, which the window's page is here.
    const hold = (name, json, front = [page]) => globalThis.__crossbind_event(name, json, true, front);
    // The page listens, and the request for pushes it makes takes the next one.
    const listenAgain = async () => {
        await listenTo(['resumed']);
        const next = askForPushes();
        await new Promise(setImmediate);
        emit('resumed', '1');
        expect(JSON.parse(await next)).toEqual([0, [['event', 'resumed', 1]]]);
    };

    test('holds the events held for the page that come before it asks for those of their name, and hands each over once', async () => {
        reload();
        await listenTo(['open-url', 'tapped', 'other']);
        hold('open-url', '{"url":"myapp://launch"}');
        const waiting = askForPushes();
        await new Promise(setImmediate);
        hold('open-url', '{"url":"myapp://before"}');
        hold('tapped', '{"id":7}');
        emit('other', '1');
        expect(JSON.parse(await waiting)).toEqual([0, [['event', 'other', 1]]]);

        expect(JSON.parse(await askForHeld('open-url'))).toEqual([0, [{ url: 'myapp://launch' }, { url: 'myapp://before' }]]);
        expect(JSON.parse(await askForHeld('open-url'))).toEqual([0, []]);
        const next = askForPushes();
        await new Promise(setImmediate);
        hold('open-url', '{"url":"myapp://later"}');
        expect(JSON.parse(await next)).toEqual([0, [['event', 'open-url', { url: 'myapp://later' }]]]);
        // The page has not asked for those of another name.
        expect(JSON.parse(await askForHeld('tapped'))).toEqual([0, [{ id: 7 }]]);
    });

    test('hands a held event to the page in front of those that asked, and to it alone', async () => {
        reload();
        const other = page + 1000;
        await listenTo(['opened']);
        await listenTo(['opened'], other);
        await askForHeld('opened');
        const own = askForPushes();
        const others = askForPushes(other);
        await new Promise(setImmediate);

        // The page in front has not asked for them.
        hold('opened', '1', [other, page]);
        expect(JSON.parse(await own)).toEqual([0, [['event', 'opened', 1]]]);
        await askForHeld('opened', other);
        hold('opened', '2', [other, page]);
        expect(JSON.parse(await others)).toEqual([0, [['event', 'opened', 2]]]);
        globalThis.__crossbind_gone(other);
    });

    // The page listens, and its request for pushes has come back, so a push waits for the next.
    const listenWithoutRequest = async () => {
        reload();
        await listenTo(['first', 'open-url', 'tick']);
        const waiting = askForPushes();
        await new Promise(setImmediate);
        emit('first', '1');
        await waiting;
    };

    test('holds again at a reload the held events alone that the page had not got', async () => {
        await listenWithoutRequest();
        await askForHeld('open-url');
        hold('open-url', '{"url":"myapp://held"}');
        emit('open-url', '{"url":"myapp://plain"}');
        reload();
        expect(JSON.parse(await askForHeld('open-url'))).toEqual([0, [{ url: 'myapp://held' }]]);
        await listenAgain();
    });

    test('hands a held event a page went without to another page that asked for those of its name', async () => {
        await listenWithoutRequest();
        await askForHeld('open-url');
        const other = page + 1000;
        await listenTo(['open-url'], other);
        await askForHeld('open-url', other);
        const others = askForPushes(other);
        await new Promise(setImmediate);
        hold('open-url', '{"url":"myapp://moved"}');
        reload();
        expect(JSON.parse(await others)).toEqual([0, [['event', 'open-url', { url: 'myapp://moved' }]]]);
        expect(JSON.parse(await askForHeld('open-url'))).toEqual([0, []]);
        globalThis.__crossbind_gone(other);
        await listenAgain();
    });

    test('holds an event held for a page that asked for those of its name but does not listen to them', async () => {
        await listenWithoutRequest();
        expect(JSON.parse(await askForHeld('tapped'))).toEqual([0, []]);
        hold('tapped', '{"id":8}');
        expect(JSON.parse(await askForHeld('tapped'))).toEqual([0, [{ id: 8 }]]);
        await listenAgain();
    });

    test('holds again a held event that later events pushed out of those waiting, for the next ask', async () => {
        await listenWithoutRequest();
        await askForHeld('open-url');
        hold('open-url', '{"url":"myapp://oldest"}');
        for (let i = 0; i < 1000; i += 1) emit('tick', String(i));
        expect(JSON.parse(await askForHeld('open-url'))).toEqual([0, [{ url: 'myapp://oldest' }]]);
        const [, entries] = JSON.parse(await askForPushes());
        expect([entries.length, entries.some(([, name]) => name === 'open-url')]).toEqual([1000, false]);
    });

    test('holds what comes once the page asked but before it listens', async () => {
        reload();
        await listenTo(['open-url']);
        expect(JSON.parse(await askForHeld('open-url'))).toEqual([0, []]);
        hold('open-url', '{"url":"myapp://early"}');
        expect(JSON.parse(await askForHeld('open-url'))).toEqual([0, [{ url: 'myapp://early' }]]);
        await listenAgain();
    });

    test('holds a thousand events of a name at most, and refuses an ask without a name', async () => {
        reload();
        for (let i = 0; i < 1001; i += 1) hold('open-url', JSON.stringify({ url: `myapp://${i}` }));
        const [, values] = JSON.parse(await askForHeld('open-url'));
        expect([values.length, values[0], values.at(-1)]).toEqual([1000, { url: 'myapp://0' }, { url: 'myapp://999' }]);
        const [status, error] = JSON.parse(await transport.send(TOKEN + JSON.stringify(['app', 0, ['events.held'], [{}]])));
        expect(status).toBe(1);
        expect(JSON.stringify(error)).toContain('events.held takes the name of an event');
        await listenAgain();
    });

    const askForRuns = () => sendAs(page, TOKEN + JSON.stringify(['events', 0, [], ['numbers']]));
    const askForTuples = () => sendAs(page, TOKEN + JSON.stringify(['events', 0, [], ['numbers', 'tuples']]));

    async function listenForTuples() {
        await listenWithoutRequest();
        emit('tick', '0');
        await askForTuples();
    }

    test('keeps tuple runs separate across changes of arity, id, event and drop', async () => {
        await listenForTuples();
        const call = globalThis.__crossbind_called;
        call(page, 2, 0, 1);
        call(page, 2, 2, 3);
        call(page, 2, 4, 5, 6);
        call(page, 2, 7, 8, 9);
        call(page, 3, 10, 11, 12);
        emit('tick', '1');
        call(page, 3, 13, 14, 15);
        globalThis.__crossbind_dropped(page, 3, 1);
        call(page, 2, 16);
        call(page, 2, 17);
        expect(JSON.parse(await askForTuples())).toEqual([0, [
            ['tuples', 2, [0, 1, 2, 3], 2], ['tuples', 2, [4, 5, 6, 7, 8, 9], 3],
            ['cb', 3, [10, 11, 12]], ['event', 'tick', 1], ['cb', 3, [13, 14, 15]],
            ['drop', 3, 1], ['numbers', 2, [16, 17]],
        ]]);
    });

    test('bounds each numeric run at whole calls even when the width does not divide 256', async () => {
        await listenForTuples();
        const expected = [];
        for (let width = 2; width <= 8; ++width) {
            const count = Math.floor(256 / width);
            const values = Array.from({ length: (count + 2) * width }, (_, i) => i / 8);
            values[0] = Number.MIN_VALUE;
            values[1] = Number.MAX_VALUE;
            for (let i = 0; i < values.length; i += width) {
                globalThis.__crossbind_called(page, 7, ...values.slice(i, i + width));
            }
            expected.push(['tuples', 7, values.slice(0, count * width), width],
                ['tuples', 7, values.slice(count * width), width]);
        }
        expect(JSON.parse(await askForTuples())).toEqual([0, expected]);
    });

    test('expands queued tuples if another poll only understands one-number runs', async () => {
        await listenForTuples();
        const expected = Array.from({ length: 100 }, (_, i) => ['cb', 3, [i, i / 8, -i - 1]]);
        for (const [, id, args] of expected) globalThis.__crossbind_called(page, id, ...args);
        expect(JSON.parse(await askForRuns())).toEqual([0, expected]);
    });

    test('splits a tuple run at the original call boundary in a full reply', async () => {
        await listenForTuples();
        const expected = Array.from({ length: 5 }, (_, i) => ['cb', 42, [i, i / 16, i + 1]]);
        const used = expected.slice(0, 3).reduce((n, call) => n + JSON.stringify(call).length,
            JSON.stringify(['cb', 5, ['']]).length);
        globalThis.__crossbind_called(page, 5, 'x'.repeat(4 * 1024 * 1024 - used));
        for (const [, id, args] of expected) globalThis.__crossbind_called(page, id, ...args);
        const [, first] = JSON.parse(await askForTuples());
        expect(first.slice(1)).toEqual(expected.slice(0, 3));
        expect(JSON.parse(await askForPushes())).toEqual([0, expected.slice(3)]);
    });

    test('only packs consecutive calls on polls that accept numeric runs', async () => {
        await listenWithoutRequest();
        const values = Array.from({ length: 258 }, (_, i) => i / 16);
        for (const n of values) globalThis.__crossbind_called(page, 3, n);
        emit('tick', '7');
        globalThis.__crossbind_called(page, 3, -2);
        globalThis.__crossbind_called(page, 4, Number.MIN_VALUE);
        globalThis.__crossbind_called(page, 4, Number.MAX_VALUE);
        globalThis.__crossbind_called(page, 4, 1, 2);
        globalThis.__crossbind_message(page, 4, 42);
        globalThis.__crossbind_dropped(page, 4, 1);
        expect(JSON.parse(await askForRuns())).toEqual([0, [
            ['numbers', 3, values.slice(0, 256)], ['numbers', 3, values.slice(256)], ['event', 'tick', 7],
            ['cb', 3, [-2]], ['numbers', 4, [Number.MIN_VALUE, Number.MAX_VALUE]],
            ['cb', 4, [1, 2]], ['msg', 4, 42], ['drop', 4, 1],
        ]]);
        // A different script can take over the next request on the same page.
        for (const n of [1, 2]) globalThis.__crossbind_called(page, 3, n);
        expect(JSON.parse(await askForPushes())).toEqual([0, [['cb', 3, [1]], ['cb', 3, [2]]]]);
    });

    test('the compact reply keeps the old text budget even when more runs would fit', async () => {
        await listenWithoutRequest();
        const id = Number.MAX_SAFE_INTEGER;
        const numbers = Array.from({ length: 257 }, (_, i) => ['cb', id, [i / 16]]);
        const size = numbers.slice(0, 256).reduce((n, item) => n + JSON.stringify(item).length,
            JSON.stringify(['cb', 5, ['']]).length);
        globalThis.__crossbind_called(page, 5, 'x'.repeat(4 * 1024 * 1024 - size));
        for (const [, key, [n]] of numbers) globalThis.__crossbind_called(page, key, n);
        const [, first] = JSON.parse(await askForRuns());
        expect(first.slice(1)).toEqual([['numbers', id, numbers.slice(0, 256).map(item => item[2][0])]]);
        expect(JSON.parse(await askForPushes())).toEqual([0, numbers.slice(256)]);
    });

    test('replays consecutive numeric calls with their original wire shape, id and order', async () => {
        await listenWithoutRequest();
        const expected = [];
        const sendNumbers = (id, values) => {
            for (const n of values) {
                globalThis.__crossbind_called(page, id, n);
                expected.push(['cb', id, [n]]);
            }
        };
        sendNumbers(7, Array.from({ length: 513 }, (_, i) => i / 16));
        sendNumbers(Number.MAX_SAFE_INTEGER, [0, -2, Number.MIN_VALUE, Number.MAX_VALUE, 1e-7, 1e21]);
        emit('tick', '17');
        expected.push(['event', 'tick', 17]);
        sendNumbers(7, [20, 20]);
        globalThis.__crossbind_message(page, 7, 21);
        expected.push(['msg', 7, 21]);
        sendNumbers(7, [22, 23]);
        globalThis.__crossbind_dropped(page, 7, 1);
        expected.push(['drop', 7, 1]);
        expect(await askForPushes()).toBe(JSON.stringify([0, expected]));
    });

    test('keeps the same callback id on two pages independent through a reload', async () => {
        await listenWithoutRequest();
        const other = page + 1000;
        try {
            for (let n = 1; n <= 300; n += 1) {
                globalThis.__crossbind_called(page, 7, n);
                globalThis.__crossbind_called(other, 7, -n);
            }
            reload();
            globalThis.__crossbind_called(page, 7, 301);
            expect(JSON.parse(await askForPushes())).toEqual([0, [['cb', 7, [301]]]]);
            const [, entries] = JSON.parse(await askForPushes(other));
            expect(entries).toEqual(Array.from({ length: 300 }, (_, i) => ['cb', 7, [-i - 1]]));
        } finally {
            globalThis.__crossbind_gone(other);
        }
    });

    test('splits a numeric sequence at the same text limit as independent calls', async () => {
        await listenWithoutRequest();
        const overhead = JSON.stringify(['cb', 5, ['']]).length;
        const numbers = Array.from({ length: 257 }, (_, i) => ['cb', 7, [i]]);
        const size = numbers.slice(0, 3).reduce((n, item) => n + JSON.stringify(item).length, overhead);
        globalThis.__crossbind_called(page, 5, 'x'.repeat(4 * 1024 * 1024 - size));
        for (const [, id, [n]] of numbers) globalThis.__crossbind_called(page, id, n);
        const [, first] = JSON.parse(await askForPushes());
        expect(first.slice(1)).toEqual(numbers.slice(0, 3));
        expect(JSON.parse(await askForPushes())).toEqual([0, numbers.slice(3)]);
    });

    test('keeps callbacks and messages in place across repeated overflow and a new poll', async () => {
        await listenWithoutRequest();
        const expected = [];
        for (let i = 0; i < 7000; i += 1) {
            if (i % 4 === 0) {
                globalThis.__crossbind_called(page, 7, i);
                expected.push(['cb', 7, [i]]);
            }
            if (i % 7 === 0) {
                globalThis.__crossbind_message(page, 8, i);
                expected.push(['msg', 8, i]);
            }
            emit('tick', String(i));
            if (i >= 6000) expected.push(['event', 'tick', i]);
        }
        globalThis.__crossbind_dropped(page, 7, 1);
        expected.push(['drop', 7, 1]);
        expect(JSON.parse(await askForPushes())).toEqual([0, expected]);
        for (let i = 0; i <= 1000; i += 1) emit('tick', String(i));
        const [, next] = JSON.parse(await askForPushes());
        expect(next).toHaveLength(1000);
        expect(next[0]).toEqual(['event', 'tick', 1]);
    });

    test('a reload recovers evicted and still queued held events once each', async () => {
        await listenWithoutRequest();
        await askForHeld('open-url');
        globalThis.__crossbind_called(page, 8, 1);
        hold('open-url', '1');
        for (let i = 0; i < 1000; i += 1) emit('tick', String(i));
        hold('open-url', '2');
        reload();
        expect(JSON.parse(await askForHeld('open-url'))).toEqual([0, [1, 2]]);
        expect(JSON.parse(await askForHeld('open-url'))).toEqual([0, []]);
        await listenAgain();
    });

    test('counts only events in the delivered prefix when a callback splits a poll', async () => {
        await listenWithoutRequest();
        for (let i = 0; i < 1001; i += 1) emit('tick', String(i));
        emit('tick', '-1');
        globalThis.__crossbind_called(page, 7, 'x'.repeat(4 * 1024 * 1024));
        globalThis.__crossbind_called(page, 7, 11);
        emit('tick', '0');
        const [, first] = JSON.parse(await askForPushes());
        expect(first).toHaveLength(1000);
        expect(first[0]).toEqual(['event', 'tick', 3]);
        expect(first.at(-2)).toEqual(['event', 'tick', -1]);
        expect(first.at(-1).slice(0, 2)).toEqual(['cb', 7]);
        for (let i = 1; i <= 1000; i += 1) emit('tick', String(i));
        globalThis.__crossbind_dropped(page, 7, 1);
        const [, rest] = JSON.parse(await askForPushes());
        expect(rest).toHaveLength(1002);
        expect(rest[0]).toEqual(['cb', 7, [11]]);
        expect(rest[1]).toEqual(['event', 'tick', 1]);
        expect(rest.at(-2)).toEqual(['event', 'tick', 1000]);
        expect(rest.at(-1)).toEqual(['drop', 7, 1]);
    });

    test('keeps the latest events for a page that asks no more, up to a limit', async () => {
        await listenTo(['tick']);
        for (let i = 0; i < 1005; i += 1) emit('tick', String(i));

        const [, entries] = JSON.parse(await askForPushes());

        expect(entries).toHaveLength(1000);
        expect(entries[0]).toEqual(['event', 'tick', 5]);
        expect(entries.at(-1)).toEqual(['event', 'tick', 1004]);
    });

    test("keeps a call's messages, with their bytes, whatever the events push out, and none of a page another replaced", async () => {
        globalThis.__crossbind_message(page, 7, { done: 1, bytes: new Uint8Array([5]) });
        for (let i = 0; i < 1005; i += 1) emit('tick', String(i));

        const [, entries] = JSON.parse(await askForPushes());
        globalThis.__crossbind_message(page, 8, 'gone');
        reload();
        globalThis.__crossbind_message(page, 9, 'kept');
        const [, next] = JSON.parse(await askForPushes());

        expect(entries).toHaveLength(1001);
        expect(entries[0]).toEqual(['msg', 7, { done: 1, bytes: { '\u0001t': 'view', k: 'Uint8Array', v: 'BQ==' } }]);
        expect(next).toEqual([['msg', 9, 'kept']]);
    });

    test('refuses a function the page names by no id', async () => {
        const reply = JSON.parse(await transport.send(`${TOKEN}["call",0,["add"],[{"\\u0001t":"cb","v":1e999},1]]`));

        expect(reply).toEqual([1, expect.objectContaining({ message: 'crossbind: no function of the page goes as Infinity' })]);
    });
});

describe('a page of another role than the app\'s, as one of an origin an extension serves', () => {
    const project = 900000;
    const asProject = (message) => sendAs(project, TOKEN + JSON.stringify(message), 'project');

    test("reaches neither the module nor the events the app holds for its own pages", async () => {
        const called = JSON.parse(await asProject(['call', 0, ['add'], [1, 2]]));
        const held = JSON.parse(await asProject(['app', 0, ['events.held'], [{ name: 'news' }]]));

        expect(called).toEqual([1, expect.objectContaining({ message: "crossbind: a page of the role project reaches the app's functions alone, not its module" })]);
        expect(held).toEqual([1, expect.objectContaining({ message: 'crossbind: a page of the role project takes no events the app holds for its own pages' })]);
    });

    test('hears the events sent to it alone, not those for every page or the one in front', async () => {
        await asProject(['listen', 0, ['news'], [1]]);
        const waiting = asProject(['events', 0, [], []]);
        await new Promise(setImmediate);

        globalThis.__crossbind_event('news', '1', false, null);
        globalThis.__crossbind_event('news', '2', false, [project]);
        globalThis.__crossbind_event('news', '3', false, project);

        expect(JSON.parse(await waiting)).toEqual([0, [['event', 'news', 3]]]);
        globalThis.__crossbind_gone(project);
    });
});
