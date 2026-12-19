import { test } from 'node:test';
import assert from 'node:assert/strict';
import conversation from '../src/conversation.js';
import rowOf from '../src/rows.js';

const incoming = { id: 1, author: 'them', type: 'text', text: 'first', timestamp: '2025-01-01T23:59:00Z' };
const photo = { ...incoming, id: 2, type: 'photo', photo: 'photo_01.jpg', text: '' };

test('the incoming stream cycles through received text, skipping photos and sent messages', () => {
    assert.throws(() => conversation([photo]), /incoming/);
    const chat = conversation([incoming, photo, { ...incoming, id: 3, author: 'me', text: 'sent' }]);
    chat.receive();
    chat.send('outgoing');
    chat.receive();
    assert.equal(chat.length, 6);
    assert.deepEqual([3, 4, 5].map((i) => chat.at(i).text), ['first', 'outgoing', 'first']);
    assert.equal(chat.dayOf(3) - chat.dayOf(2), 1);
});

test('groups update across a page boundary and each day has a single header', () => {
    const chat = conversation([incoming, photo]);
    chat.receive();
    assert.match(rowOf(chat, 2), /class="row text theirs first last"/);
    chat.receive();
    assert.match(rowOf(chat, 2), /class="row text theirs first"/);
    assert.match(rowOf(chat, 3), /class="row text theirs last"/);
    assert.doesNotMatch(rowOf(chat, 3), /class="day"/);
    assert.match(rowOf(chat, 1), /height="315"/);
});

test('only a known photo filename may appear in the image markup', () => {
    const chat = conversation([incoming, { ...photo, photo: '" onerror="bad' }]);
    assert.doesNotMatch(rowOf(chat, 1), /<img/);
    chat.send('<button>&');
    assert.match(rowOf(chat, 2), /&lt;button&gt;&amp;/);
});
