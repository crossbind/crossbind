import assert from 'node:assert/strict';
import test from 'node:test';
import { onlyLostRunners } from '../lost-runners.mjs';

const REPOSITORY = 'crossbind/crossbind';
const RUN = 46513101941;
const NO_RUNNER = 'The job was not acquired by Runner of type hosted even after multiple attempts';
const CAPACITY = 'Due to capacity constraints, jobs targeting macOS arm64 runners may experience longer queue times.';

function github(jobs, annotations = {}) {
    return async (endpoint) => {
        if (endpoint === `repos/${REPOSITORY}/actions/runs/${RUN}/attempts/2/jobs?per_page=100`) return { jobs };
        const check = /^repos\/crossbind\/crossbind\/check-runs\/(\d+)\/annotations$/.exec(endpoint);
        if (check && annotations[check[1]]) return annotations[check[1]].map((message) => ({ message }));
        throw new Error(`unexpected request ${endpoint}`);
    };
}

const job = (id, name, conclusion, steps = 0) => ({ id, name, conclusion, steps: Array.from({ length: steps }, (_, number) => ({ number })) });
const look = (api) => onlyLostRunners({ api, repository: REPOSITORY, run: RUN, attempt: 2 });

test('an attempt whose stopped jobs no runner took runs them again', async () => {
    const api = github([job(1, 'app-ios', 'success', 21), job(2, 'app', 'cancelled'), job(3, 'bridges', 'skipped')], { 2: [NO_RUNNER, CAPACITY] });
    assert.deepEqual(await look(api), { lost: true, reason: 'no runner took app' });
});

test('a job that ran keeps the attempt red, beside one no runner took', async () => {
    const api = github([job(1, 'app-ios', 'failure', 21), job(2, 'app', 'cancelled')], { 2: [NO_RUNNER] });
    assert.deepEqual(await look(api), { lost: false, reason: 'app-ios ran and ended in failure' });
});

test('a job stopped before it ran for another reason keeps the attempt red', async () => {
    const api = github([job(1, 'run (windows-latest, x64)', 'cancelled')], {
        1: ['The strategy configuration was canceled because "run.windows-11-arm_arm64" failed'],
    });
    assert.equal((await look(api)).lost, false);
});

test('an attempt that stopped no job runs no more', async () => {
    const api = github([job(1, 'app-ios', 'success', 21)]);
    assert.equal((await look(api)).lost, false);
});
