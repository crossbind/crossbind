import assert from 'node:assert/strict';
import { createHash } from 'node:crypto';
import { test } from 'node:test';
import { approvedRevision } from '../scripts/android/approval.js';

const files = { 'index.html': '<p>Test</p>' };
const digest = createHash('sha256').update(JSON.stringify(files)).digest('hex');
const job = { files, digest };
const approval = 'a'.repeat(64);

test('an existing page still obtains a passkey assertion before requesting the revision', async () => {
    const calls = [];
    const post = async (data) => {
        calls.push(data);
        return data.start ? { options: { challenge: 'one' } } : job;
    };
    const verify = async ({ challenge }) => ({ id: challenge });
    assert.equal(await approvedRevision({}, post, verify), job);
    assert.deepEqual(calls, [{ start: true }, { credential: { id: 'one' } }]);
});

test('redeeming approval sends only the reference and never prompts again', async () => {
    const calls = [];
    const post = async (data) => {
        calls.push(data);
        return job;
    };
    assert.equal(await approvedRevision({ approval, digest }, post, assert.fail), job);
    assert.deepEqual(calls, [{ approval }]);
    await assert.rejects(approvedRevision({ approval, digest }, async () => { throw new Error('Expired'); }, assert.fail), /Expired/);
    await assert.rejects(approvedRevision({ approval: '', digest }, assert.fail, assert.fail), /Approval unavailable/);
    await assert.rejects(approvedRevision({ approval }, assert.fail, assert.fail), /Approval unavailable/);
});

test('both flows check the received bytes and a resumed job also matches the reviewed digest', async () => {
    const changed = async () => ({ ...job, files: {} });
    await assert.rejects(approvedRevision({}, changed, async () => ({})), /Revision mismatch/);
    await assert.rejects(approvedRevision({ approval, digest }, changed), /Revision mismatch/);
    await assert.rejects(approvedRevision({ approval, digest: 'b'.repeat(64) }, async () => job), /Revision mismatch/);
});
