import { test } from 'node:test';
import assert from 'node:assert/strict';
import { createLeaving } from '../panel/src/leaving.js';

test('the panel\'s own navigation asks while a page holds edits the browser could not keep, and goes on its person\'s word', () => {
    const asked = [];
    let answer = false;
    const leaving = createLeaving((question) => {
        asked.push(question);
        return answer;
    });

    const free = leaving.mayLeave();
    const release = leaving.hold('Leave without saving?');
    const refused = leaving.mayLeave();
    answer = true;
    const agreed = leaving.mayLeave();
    const stale = leaving.hold('Another page?');
    release();
    const kept = leaving.mayLeave();
    stale();

    assert.deepEqual([free, refused, agreed, kept, leaving.mayLeave()], [true, false, true, true, true]);
    assert.deepEqual(asked, ['Leave without saving?', 'Leave without saving?', 'Another page?']);
});

test('discarding the store form leaves an unsaved code guard in place', () => {
    const leaving = createLeaving(() => false);
    const releaseCode = leaving.hold('Code?', (path) => path.startsWith('/p/a/'));
    const releaseForm = leaving.hold('Listing?');
    assert.equal(leaving.mayLeave('/p/a/versions'), false);
    releaseForm();
    assert.equal(leaving.mayLeave('/p/a/versions'), true);
    assert.equal(leaving.mayLeave('/usage'), false);
    releaseCode();
    assert.equal(leaving.mayLeave('/usage'), true);
});

test('a page of the same project keeps its edits, so a move to it asks nothing', () => {
    const asked = [];
    const leaving = createLeaving((question) => asked.push(question) && false);
    leaving.hold('Leave?', (href) => href.startsWith('/p/a/') || href === '/p/a');

    assert.deepEqual([leaving.mayLeave('/p/a/versions'), leaving.mayLeave('/p/a'), leaving.mayLeave('/p/ab'), leaving.mayLeave('/usage')], [true, true, false, false]);
    assert.equal(asked.length, 2);
});
