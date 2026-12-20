import assert from 'node:assert/strict';
import test from 'node:test';
import { buildTimeouts, onlyLostRunners } from '../lost-runners.mjs';

const REPOSITORY = 'crossbind/crossbind';
const RUN = 46513101941;
const NO_RUNNER = 'The job was not acquired by Runner of type hosted even after multiple attempts';
const CAPACITY = 'Due to capacity constraints, jobs targeting macOS arm64 runners may experience longer queue times.';

function github(jobs, annotations = {}, attempt = 2) {
    return async (endpoint) => {
        if (endpoint === `repos/${REPOSITORY}/actions/runs/${RUN}/attempts/${attempt}/jobs?per_page=100`) return { jobs };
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

const TIMEOUT = 'The job has exceeded the maximum execution time of 12m0s';
const cancelled = job(2, 'build (linux)', 'cancelled', 4);
const timeouts = (jobs, annotations, workflow = 'build windows') =>
    buildTimeouts({ api: github(jobs, annotations, 1), repository: REPOSITORY, run: RUN, workflow });

test('a Windows job timeout can leave Docker startup in progress and the job cancelled', async () => {
    const frozen = { ...cancelled, steps: [{ name: 'Start Docker Desktop and wait for its Linux engine', status: 'in_progress' }] };
    assert.deepEqual(await timeouts([job(1, 'build (web)', 'success', 12), frozen], { 2: [TIMEOUT] }), [2]);
});

test('multiple Windows jobs can time out together', async () => {
    assert.deepEqual(await timeouts([cancelled, job(3, 'build (android)', 'timed_out', 4)], { 2: [TIMEOUT] }), [2, 3]);
});

test('only the iOS sample build qualifies for its timeout retry', async () => {
    const ios = 'test ios sample';
    const build = job(3, 'build', 'cancelled', 12);
    const annotations = { 3: [CAPACITY, 'The job has exceeded the maximum execution time of 30m0s'] };
    assert.deepEqual(await timeouts([job(1, 'bridge-tools / build', 'success'), build], annotations, ios), [3]);
    assert.deepEqual(await timeouts([job(3, 'build', 'timed_out', 12)], {}, ios), [3]);
    assert.deepEqual(await timeouts([job(1, 'bridge-tools / build', 'timed_out')], {}, ios), []);
    assert.deepEqual(await timeouts([build], annotations, 'build windows'), []);
    assert.deepEqual(await timeouts([build], annotations, 'build macos'), []);
    assert.deepEqual(await timeouts([cancelled], { 2: [TIMEOUT] }, ios), []);
});

test('manual and superseded cancellations never qualify, even alongside a timeout', async () => {
    for (const messages of [[], ['The operation was canceled.'], ['Canceling since a higher priority waiting request exists']]) {
        assert.deepEqual(await timeouts([cancelled], { 2: messages }), []);
        assert.deepEqual(await timeouts([job(2, 'build', 'cancelled', 12)], { 2: messages }, 'test ios sample'), []);
        assert.deepEqual(await timeouts([job(1, 'build (web)', 'timed_out', 4), cancelled], { 2: messages }), []);
    }
});

test('a timeout retry excludes the tested-tree check, failed builds and runs without stopped jobs', async () => {
    assert.deepEqual(await timeouts([job(1, 'tested / check', 'timed_out', 2)]), []);
    assert.deepEqual(await timeouts([job(1, 'build (web)', 'failure', 7), cancelled], { 2: [TIMEOUT] }), []);
    assert.deepEqual(await timeouts([job(1, 'build (web)', 'success', 12)]), []);
});
