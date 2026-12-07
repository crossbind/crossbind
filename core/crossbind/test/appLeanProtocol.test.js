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
