import assert from 'node:assert/strict';
import test from 'node:test';
import { waitForVerifiedTrain } from '../wait-for-verified-train.mjs';

const context = { repository: 'crossbind/crossbind', run: '12345', attempt: '2', planAttempt: '1', sha: 'a'.repeat(40), pause: async () => {} };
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

test('a verification reported for another commit, run or attempt is refused', async () => {
    for (const other of [{ run_id: 54321 }, { run_attempt: 1 }, { head_sha: 'b'.repeat(40) }]) {
        await assert.rejects(
            wait(async () => response({ ...verified, ...other })),
            /No successful verification/,
        );
    }
});

const publishing = { ...verified, name: 'Publish exact npm tarballs', status: 'in_progress', conclusion: null };
const failedPublish = { ...publishing, run_attempt: 1, status: 'completed', conclusion: 'failure' };
const previous = { ...verified, run_attempt: 1 };
const artifact = {
    id: 98765,
    name: `workspace-release-train-${context.sha}`,
    expired: false,
    digest: 'sha256:' + 'c'.repeat(64),
    workflow_run: { id: 12345, head_sha: context.sha },
};

function history(attempts, stored = artifact) {
    const requests = [];
    const api = async (endpoint) => {
        requests.push(endpoint);
        if (endpoint === 'repos/crossbind/crossbind/actions/artifacts/98765') return stored;
        const number = /\/runs\/12345\/attempts\/(\d+)\/jobs\?/.exec(endpoint)?.[1];
        if (!attempts[number]) throw new Error(`Unexpected request for ${endpoint}`);
        return response(...attempts[number]);
    };
    return { requests, api };
}

test('retrying publication alone recovers the verified ID after one or several failed publishes', async () => {
    for (const attempt of [2, 3]) {
        const { api, requests } = history({
            1: [previous, failedPublish],
            2: [{ ...failedPublish, run_attempt: 2 }],
            [attempt]: [{ ...publishing, run_attempt: attempt }],
        });
        const id = await waitForVerifiedTrain({ ...context, attempt: String(attempt), api, pause: assert.fail });
        assert.equal(id, '98765');
        assert.equal(requests.length, attempt + 1);
    }
});

test('a retry with any build or verification work waits for the new train', async () => {
    const snapshots = [
        response(publishing, { name: 'Build WASI', status: 'queued' }),
        response(publishing),
        response(publishing, { ...verified, name: 'Verified npm train (artifact 54321)' }),
    ];
    assert.equal(
        await wait(async (endpoint) => {
            assert.match(endpoint, /\/attempts\/2\/jobs/);
            return snapshots.shift();
        }),
        '54321',
    );
});

test('a new plan cannot reuse verification from an older plan, even on the same SHA', async () => {
    const { api, requests } = history({ 2: [publishing] });
    await assert.rejects(waitForVerifiedTrain({ ...context, api, planAttempt: '2' }), /Re-run all jobs/);
    assert.ok(requests.every((url) => url.includes('/attempts/2/jobs')));
    await assert.rejects(waitForVerifiedTrain({ ...context, api, planAttempt: '3' }), /Invalid release plan/);
    await assert.rejects(waitForVerifiedTrain({ ...context, api, planAttempt: '' }), /Invalid release plan/);
});

test('even a chain of retries cannot reach past the attempt that created the current plan', async () => {
    const { api, requests } = history({
        1: [previous, failedPublish],
        2: [{ ...failedPublish, run_attempt: 2 }],
        3: [{ ...publishing, run_attempt: 3 }],
    });
    await assert.rejects(waitForVerifiedTrain({ ...context, api, attempt: '3', planAttempt: '2' }), /No verified train/);
    assert.equal(requests.length, 2);
});

test('a failed verification that succeeded on a later retry can supply that retry’s artifact', async () => {
    const { api, requests } = history({
        1: [{ ...previous, conclusion: 'skipped' }, failedPublish],
        2: [verified, { ...failedPublish, run_attempt: 2 }],
        3: [{ ...publishing, run_attempt: 3 }],
    });
    assert.equal(await waitForVerifiedTrain({ ...context, attempt: '3', api }), '98765');
    assert.ok(requests.every((url) => !url.includes('/attempts/1/jobs')));
});

test('a retry cannot skip a more recent incomplete, failed or ambiguous attempt to find a green one', async () => {
    const failed = { ...failedPublish, run_attempt: 2 };
    for (const checks of [
        [failed, { ...verified, conclusion: 'skipped' }],
        [failed, { ...verified, status: 'in_progress' }],
        [failed, { ...verified, name: 'Build', conclusion: 'failure' }],
        [failed, { ...verified, name: 'Build' }],
        [failed, { ...verified, run_id: 7 }],
        [failed, { ...verified, head_sha: 'b'.repeat(40) }],
        [failed, previous],
        [failed, verified, verified],
        [failed, failed, verified],
        [{ ...failed, conclusion: 'success' }, verified],
        [verified],
    ]) {
        const { api, requests } = history({ 1: [previous, failedPublish], 2: checks, 3: [{ ...publishing, run_attempt: 3 }] });
        await assert.rejects(waitForVerifiedTrain({ ...context, attempt: '3', api }), /verification|Refusing publication|No verified train/);
        assert.equal(requests.length, 2);
    }
});

test('the recovered artifact must still exist under the verified ID in this run with its digest', async () => {
    for (const change of [
        { id: 1 },
        { name: 'other' },
        { expired: true },
        { digest: null },
        { workflow_run: null },
        { workflow_run: { ...artifact.workflow_run, id: 7 } },
        { workflow_run: { ...artifact.workflow_run, head_sha: 'b'.repeat(40) } },
    ]) {
        const { api } = history({ 1: [previous, failedPublish], 2: [publishing] }, { ...artifact, ...change });
        await assert.rejects(wait(api), /expired or does not match/);
    }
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
