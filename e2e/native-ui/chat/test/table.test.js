import { test } from 'node:test';
import assert from 'node:assert/strict';
import conversation from '../src/conversation.js';
import table, { transcriptWindow } from '../src/table.js';
import { messageRows, openingRows } from '../src/message-rows.js';

test('each message describes its sender, media and time without decorative glyphs', () => {
    const base = { author: 'them', id: 1, type: 'text', timestamp: '2025-01-01T12:34:56Z' };
    const chat = conversation([
        { ...base, text: 'Bonjour' },
        { ...base, id: 2, type: 'voice', duration: 65, author: 'me' },
        { ...base, id: 3, type: 'photo', photo: 'photo_01.jpg', text: 'Paris' },
    ]);
    assert.deepEqual(messageRows(chat, 0, 3).map(({ spoken }) => spoken), [
        'Hier, Camille, Bonjour, 12:34', 'Moi, Message vocal, 1 min 5 s, 12:34', 'Camille, Photo, Paris, 12:34',
    ]);
});

test('the opening asset is an exact suffix of the first batch, limited to 24 messages and one day', () => {
    const messages = Array.from({ length: 200 }, (_, id) => ({
        id, type: 'text', author: 'them', text: String(id), timestamp: '2025-01-01T12:34:56Z',
    }));
    const history = conversation(messages);
    assert.deepEqual(openingRows(history), messageRows(history, 50, 200).slice(-24));
    const next = conversation([...messages, { ...messages[0], timestamp: '2025-01-02T00:01:00Z' }]);
    const preview = openingRows(next);
    assert.equal(preview.length, 1);
    assert.equal(preview[0].day, 'Hier');
    assert.deepEqual(preview, messageRows(next, 51, 201).slice(-1));
});

function history(length) {
    return conversation(Array.from({ length }, (_, id) => ({
        id, type: 'text', author: 'them', text: String(id), timestamp: '2025-01-01T12:34:56Z',
    })));
}

test('both edges of a 10,000 message conversation stay contiguous within three pages', () => {
    const chat = history(10000);
    const { initial, change } = transcriptWindow(chat);
    let rows = initial.rows;
    let delta = initial;
    function move(event) {
        delta = change(event);
        assert.ok(delta.rows.length > 0 && delta.rows.length <= 150);
        const kept = delta.older ? rows.slice(0, rows.length - delta.trim) : rows.slice(delta.trim);
        rows = delta.older ? delta.rows.concat(kept) : kept.concat(delta.rows);
        assert.ok(rows.length <= 450);
        const first = Number(rows[0].text);
        assert.ok(rows.every(({ text }, i) => Number(text) === first + i));
        assert.equal(delta.more, first > 0);
        assert.equal(delta.newer, first + rows.length < chat.length);
    }
    change('reading');
    while (delta.more) move('older');
    assert.equal(rows[0].text, '0');
    while (delta.newer) move('newer');
    assert.equal(rows.at(-1).text, '9999');
    change('live');
    chat.receive();
    assert.equal(change('arrived').trim, 1);
});

test('a paused reader receives no duplicate backlog and can return gradually or jump to the latest', () => {
    const chat = history(750);
    const { change } = transcriptWindow(chat);
    change('reading');
    for (let n = 0; n < 1200; n++) {
        chat.receive();
        assert.equal(change('arrived'), undefined);
    }
    const next = change('live');
    assert.equal(next.rows.length, 150);
    assert.ok(next.newer && !next.pin);
    assert.equal(change('newer').rows[0].text, '150');
    chat.send('latest');
    const jump = change('sent');
    assert.ok(jump.replace && jump.pin && !jump.newer);
    assert.deepEqual(jump.rows, messageRows(chat, chat.length - 150, chat.length));
    assert.deepEqual(change('older').rows, messageRows(chat, chat.length - 300, chat.length - 150));
});

test('the live edge remains bounded through repeated arrivals and a send from the middle of history', () => {
    const chat = history(1000);
    const { initial, change } = transcriptWindow(chat);
    let rows = initial.rows;
    for (let n = 0; n < 1500; n++) {
        chat.receive();
        const delta = change('arrived');
        assert.ok(delta.pin && !delta.newer && !delta.replace);
        assert.equal(delta.rows.length, 1);
        rows = rows.slice(delta.trim).concat(delta.rows);
        assert.ok(rows.length <= 450);
    }
    assert.deepEqual(rows, messageRows(chat, chat.length - 450, chat.length));
    change('reading');
    change('older');
    chat.send('return');
    const sent = change('sent');
    assert.ok(sent.pin && sent.replace);
    assert.equal(sent.rows.at(-1).text, 'return');
    const alreadyThere = change('sent');
    assert.ok(alreadyThere.pin && !alreadyThere.replace);
    assert.equal(alreadyThere.rows.length, 0);
});

test('native batches cover the history once, then send only newly appended rows', async (t) => {
    const chat = history(304);
    let stream;
    let leave;
    const calls = [];
    globalThis.addEventListener = (event, callback) => { if (event === 'pagehide') leave = callback; };
    globalThis.ResizeObserver = class { observe() {} disconnect() {} };
    globalThis.MutationObserver = globalThis.ResizeObserver;
    globalThis.requestAnimationFrame = () => 1;
    globalThis.cancelAnimationFrame = () => {};
    globalThis.removeEventListener = () => {};
    globalThis.__crossbind_page_api = {
        takesMessages: true,
        app(name, options, transport) {
            calls.push({ name, options });
            if (name === 'transcript.mount') {
                stream = transport;
                stream.onMessage('ready');
                return new Promise((resolve) => stream.signal.addEventListener('abort', resolve));
            }
            return null;
        },
    };
    t.after(() => {
        delete globalThis.__crossbind_page_api;
        delete globalThis.ResizeObserver;
        delete globalThis.MutationObserver;
        delete globalThis.requestAnimationFrame;
        delete globalThis.cancelAnimationFrame;
        delete globalThis.removeEventListener;
        delete globalThis.addEventListener;
    });
    const list = await table({
        isConnected: true,
        getBoundingClientRect: () => ({ left: 0, top: 100, width: 402, height: 660 }),
    }, chat);
    assert.equal(calls[0].options.y, 100);
    await stream.onMessage('older');
    await stream.onMessage('older');
    assert.deepEqual(calls.map(({ options }) => [options.rows.length, options.more]), [[150, true], [150, true], [4, false]]);
    assert.deepEqual(calls.slice().reverse().flatMap(({ options }) => options.rows.map(({ text }) => Number(text))),
        Array.from({ length: 304 }, (_, i) => i));
    chat.receive();
    await list.arrived();
    assert.equal(calls.length, 3);
    await stream.onMessage('live');
    chat.send('hello');
    await list.sent();
    assert.deepEqual(calls.slice(3).map(({ options }) => [options.rows[0].text, options.sent]), [['0', false], ['hello', true]]);
    leave();
    assert.equal(stream.signal.aborted, true);
});
