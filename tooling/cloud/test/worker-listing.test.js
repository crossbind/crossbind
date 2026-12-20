import { test } from 'node:test';
import assert from 'node:assert/strict';
import { listingOf } from '../worker/listing.js';

const page = (body, head = '') => ({ 'index.html': `<!doctype html><html><head>${head}</head><body>${body}</body></html>` });

test('a store page without its own text is cut at a word, and says that it was', () => {
    const files = page('<small>Daily practice</small><h1>Take five, round 3</h1><p>Pause for five slow breaths.</p><output>0 / 5</output><button>Count a breath</button>');

    const { short } = listingOf(files, 'Take five', 3);

    assert.equal(short, 'Daily practice Take five, round 3 Pause for five slow breaths. 0 / 5 Count a…');
    assert.ok([...short].length <= 80);
});

test('a page\'s own description is the store page\'s short one, and a short page is taken whole', () => {
    const described = page('<h1>Tips</h1>', '<meta name="description" content="Split a bill &amp; the tip between friends.">');

    assert.equal(listingOf(described, 'Tip split', 1).short, 'Split a bill & the tip between friends.');
    assert.equal(listingOf(page('<h1>Tips</h1>'), 'Tip split', 1).short, 'Tips');
    assert.equal(listingOf(page(''), 'Tip split', 1).short, 'Tip split');
});

test('what the owner wrote is kept as written', () => {
    const files = { ...page('<h1>Tips</h1>'), 'store.json': JSON.stringify({ short: 'Mine', description: 'All mine' }) };

    assert.deepEqual(Object.values(listingOf(files, 'Tip split', 2)).slice(1, 3), ['Mine', 'All mine']);
});

test('a page\'s scripts, styles, title and notes are no part of its text', () => {
    const files = page('<style>h1 { color: red }</style><h1>Tips &amp; more</h1><!-- draft --><script>let total = 0;</script>', '<title>Tips app</title>');

    assert.equal(listingOf(files, 'Tip split', 1).description, 'Tips & more');
});

test('one long word is cut where the limit is', () => {
    const { short } = listingOf(page('x'.repeat(200)), 'Long', 1);

    assert.equal(short, `${'x'.repeat(79)}…`);
});
