import assert from 'node:assert/strict';
import test from 'node:test';
import { waitForVerifiedTrain } from '../wait-for-verified-train.mjs';

const context = { repository: 'crossbind/crossbind', run: '12345', attempt: '2', sha: 'a'.repeat(40), pause: async () => {} };
const verified = {
    name: 'Verified npm train (artifact 98765)',
    status: 'completed',
    conclusion: 'success',
    head_sha: context.sha,
    run_id: 12345,
    run_attempt: 2,
};
const response = (...jobs) => ({ jobs, total_count: jobs.length });
const wait = (api) => waitForVerifiedTrain({ ...context, api });

test('early approval waits through assembly, scheduling and verification before selecting the checked artifact', async () => {
    const snapshots = [
        response({ name: 'Assemble the complete package train', status: 'in_progress' }),
        response({ name: 'Assemble the complete package train', status: 'completed', conclusion: 'success' }),
        response({ ...verified, status: 'queued', conclusion: null }),
        response({ ...verified, status: 'in_progress', conclusion: null }),
        response({ name: 'Optional job', status: 'completed', conclusion: 'skipped' }, verified),
    ];
    const id = await wait(async (endpoint) => {
        assert.equal(endpoint, 'repos/crossbind/crossbind/actions/runs/12345/attempts/2/jobs?per_page=100&page=1');
        return snapshots.shift();
    });
    assert.equal(id, '98765');
    assert.equal(snapshots.length, 0);
});

test('late approval finds the verified job even on the second page and does not sleep', async () => {
    const api = async (endpoint) => {
        if (endpoint.endsWith('page=2')) return { total_count: 101, jobs: [verified] };
        return { total_count: 101, jobs: Array(100).fill({ name: 'Build', status: 'completed', conclusion: 'success' }) };
    };
    assert.equal(await waitForVerifiedTrain({ ...context, api, pause: assert.fail }), '98765');
});

test('neither a failed build nor a skipped or ambiguous verification permits publication', async () => {
    for (const conclusion of ['failure', 'cancelled', 'timed_out']) {
        const build = { name: 'Build WASI', status: 'completed', conclusion };
        await assert.rejects(
            wait(async () => response(build)),
            /Refusing publication/,
        );
    }
    await assert.rejects(
        wait(async () => response({ ...verified, conclusion: 'skipped' })),
        /No successful verification/,
    );
    await assert.rejects(
        wait(async () => response(verified, verified)),
        /Multiple verification/,
    );
    await assert.rejects(
        wait(async () => response({ ...verified, name: 'Verified npm train (artifact 12,34)' })),
        /did not identify/,
    );
});

test('rejects another commit, run, or attempt and never falls back to old results on a publish-only retry', async () => {
    for (const other of [{ run_id: 54321 }, { run_attempt: 1 }, { head_sha: 'b'.repeat(40) }]) {
        await assert.rejects(
            wait(async () => response({ ...verified, ...other })),
            /No successful verification/,
        );
    }
    await assert.rejects(
        wait(async () => response({ name: 'Publish exact npm tarballs', status: 'in_progress' })),
        /Re-run all jobs/,
    );
});

test('a temporary API failure can recover but a persistent failure stops the train', async () => {
    let requests = 0;
    const api = async () => {
        if (++requests === 2) return response(verified);
        throw new Error('API unavailable');
    };
    assert.equal(await wait(api), '98765');
    await assert.rejects(wait(api), /API unavailable/);
    assert.equal(requests, 6);
});
