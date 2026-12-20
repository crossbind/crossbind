import { test } from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import * as policy from '../../cloud-contracts/policy.js';
import { PLAYGROUND_LANGUAGES } from '../../cloud-contracts/account.js';
import { errors } from '../../cloud-contracts/playground.js';
import { isPlaygroundReturn, playgroundPage } from '../worker/returns.js';
import { TOKEN_IDLE_DAYS, USAGE_MONTHS_KEPT } from '../worker/accounts.js';
import { APP_CODE_SECONDS, APP_SIGN_IN_SECONDS } from '../worker/app-sign-in.js';
import { DEVICE_CODE_SECONDS } from '../worker/devices.js';
import { DEV_SESSION_SECONDS } from '../worker/project-sessions.js';
import { minAccountDays } from '../worker/oauth.js';
import { PENDING_TTL_SECONDS, SESSION_TTL_MS } from '../worker/session.js';
import { RUNNER_IDLE_SECONDS } from '../worker/runner-api.js';
import { settingsOf } from '../worker/settings.js';
import { SNAPSHOT_DAYS, removeSnapshotRoute } from '../worker/snapshots.js';

const read = (path) => readFileSync(new URL(path, import.meta.url), 'utf8');
const wrangler = read('../wrangler.jsonc');

test('Cloud lifetimes and production limits match the public privacy contract', () => {
    assert.deepEqual({ ...policy }, {
        APP_CODE_SECONDS, APP_SIGN_IN_SECONDS, DEVICE_CODE_SECONDS, DEV_SESSION_SECONDS, PENDING_TTL_SECONDS,
        RUNNER_IDLE_SECONDS, SESSION_TTL_MS, SNAPSHOT_DAYS, TOKEN_IDLE_DAYS, USAGE_MONTHS_KEPT,
        MIN_GITHUB_ACCOUNT_DAYS: minAccountDays({}), NEW_ACCOUNT_DAILY: settingsOf({}).newAccountDaily,
    });
    const production = wrangler.slice(0, wrangler.indexOf('"env"'));
    for (const key of ['MIN_GITHUB_ACCOUNT_DAYS', 'NEW_ACCOUNT_DAILY']) {
        assert.ok(production.includes(`"${key}": "${policy[key]}"`), key);
    }
});

test('both deployments schedule pruning and the Worker removes expired records', () => {
    const scheduled = read('../worker/index.js');
    const crons = [...wrangler.matchAll(/"crons": \[([^\]]*)\]/g)].map(([, list]) => list);
    assert.deepEqual(crons, ['"17 3 * * *", "*/15 * * * *"', '"17 3 * * *", "*/15 * * * *"']);
    for (const call of [
        'createDeviceCodes(env.DB).prune()', 'pruneArtifacts(env, at)', 'createAppCodes(env.DB).prune()',
        'createProjectSessions(env.DB).prune()', 'createSnapshots(env.DB, env.SNAPSHOTS).prune()',
    ]) assert.ok(scheduled.includes(call), call);
    assert.equal(typeof removeSnapshotRoute, 'function');
});

test('each published playground language has a working return path', () => {
    for (const code of PLAYGROUND_LANGUAGES) {
        const target = 'playground-' + code;
        assert.ok(isPlaygroundReturn(target));
        assert.equal(playgroundPage(target, 'https://crossbind.dev/playground/'), `https://crossbind.dev/${code}/playground/`);
    }
});

test('the playground uses the public message catalog for every literal service error', () => {
    const api = read('../worker/api.js');
    assert.deepEqual(new Set([...api.matchAll(/\berrors\.(\w+)/g)].map(([, key]) => key)), new Set(Object.keys(errors)));
    assert.doesNotMatch(api.replace(/`(?:\\.|[^`\\\n])*`/g, '``'), /\berror: [^'"\n]*['"]/);
});
