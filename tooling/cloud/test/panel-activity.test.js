import { test } from 'node:test';
import assert from 'node:assert/strict';
import { sentenceOf } from '../panel/src/activity.js';

test('an event reads as a sentence, by the names the server found', () => {
    assert.equal(sentenceOf({ action: 'project.created', by: 'ada', about: 'Atlas' }), 'ada made Atlas');
    assert.equal(sentenceOf({ action: 'member.role.viewer', by: 'ada', about: 'lin' }), 'ada made lin a viewer');
    assert.equal(sentenceOf({ action: 'invite.sent', by: 'ada', about: 'admin' }), 'ada invited an admin by email');
    assert.equal(sentenceOf({ action: 'invite.created', by: 'ada', about: 'viewer' }), 'ada made a link that invites a viewer');
});

test('what is gone since is named by what it was, and an action the panel has no words for by its name', () => {
    assert.equal(sentenceOf({ action: 'project.app_id', by: null, about: null }), 'A past member chose the app ID of a deleted project');
    assert.equal(sentenceOf({ action: 'member.removed', by: 'ada', about: null }), 'ada removed a past member');
    assert.equal(sentenceOf({ action: 'grant.revoked', by: 'ada', about: null }), 'ada revoked a CI key');
    assert.equal(sentenceOf({ action: 'studio.something', by: 'ada', about: 'x' }), 'ada: studio.something');
});
