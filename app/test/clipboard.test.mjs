import assert from 'node:assert/strict';
import { createHash } from 'node:crypto';
import test from 'node:test';
import { RUN_TEXTS, clipboardAnswer, readsClipboard } from '../e2e/clipboard.mjs';

// A text of its user's, of words no digest's hex holds.
const COPIED = 'what its user copied: my password';

test('the run names a clipboard of one of its own texts', () => {
    for (const text of RUN_TEXTS) assert.deepEqual(clipboardAnswer(text), { own: text });
});

test('a clipboard of another text is not in the answer, whose digest compares a read before with one after', () => {
    const answer = clipboardAnswer(COPIED);
    const said = JSON.stringify(answer);
    assert.deepEqual(Object.keys(answer), ['digest']);
    for (const word of COPIED.split(/\W+/).filter(Boolean)) assert.ok(!said.includes(word), `${word} in ${said}`);
    assert.deepEqual(clipboardAnswer(COPIED), answer);
    assert.notDeepEqual(clipboardAnswer(`${COPIED}.`), answer);
});

test("the digest is under the run's own key: the text's plain digest is not it", () => {
    const plain = createHash('sha256').update(COPIED).digest('hex');
    assert.ok(!plain.startsWith(clipboardAnswer(COPIED).digest));
});

test('a leg that reads no clipboard answers nothing of one', () => {
    assert.deepEqual(clipboardAnswer(null), {});
});

test("the run reads the clipboard past the page on macOS and Windows alone, not in the iOS Simulator, whose pasteboard takes the Mac's", () => {
    for (const [platform, host] of [[undefined, 'darwin'], [undefined, 'win32'], ['windows', 'win32']]) assert.equal(readsClipboard(platform, host), true, `${platform} on ${host}`);
    for (const [platform, host] of [['ios', 'darwin'], ['android', 'darwin'], ['android', 'linux'], [undefined, 'linux']]) assert.equal(readsClipboard(platform, host), false, `${platform} on ${host}`);
});
