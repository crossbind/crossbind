import { test } from 'node:test';
import assert from 'node:assert/strict';
import { cloudHarness } from './support/cloud.mjs';

test('Usage holds the day’s app limits, the build meters, and the Free plan', async () => {
    const h = await cloudHarness();
    await h.studio('create_app', { name: 'Take five' });
    const page = await h.page('usage', { workspace: h.owner.id });
    assert.equal(page.usage.plan, 'free');
    assert.deepEqual(page.apps.used, { revisions: 1, handoffs: 0, downloads: 0 });
    assert.deepEqual(Object.keys(page.apps.limits), ['revisions', 'handoffs', 'downloads']);
    assert.ok(page.apps.resets > h.now());
    assert.ok(page.usage.playground.limit > 0 && page.usage.builds);
    assert.equal(page.plans, undefined);
    for (const key of ['subscription', 'pending', 'checkout', 'pricing']) assert.equal(key in page.usage, false);
    assert.equal(page.projects, undefined, 'a workspace page reads no projects');
});

test('legacy records cannot change Free limits or combine personal and shared usage', async () => {
    const h = await cloudHarness();
    const org = await h.team('Studio', h.owner);
    const dev = await h.member('2');
    await h.join(org, dev, 'developer');
    const at = h.now();
    for (const plan of ['free', 'pro', 'scale']) {
        for (const id of [h.owner.id, org]) {
            if (plan !== 'free') await h.db.prepare(`INSERT OR REPLACE INTO subscriptions
                (workspace,subscription_id,customer,plan,status,starts,ends,updated,checked) VALUES(?,?,'ctm',?,'active',?,?,?,0)`)
                .bind(id, 'sub_' + id, plan, at - 60000, at + 86400000, at).run();
            const page = await h.page('usage', { workspace: id });
            assert.equal(page.workspace.plan, 'free');
            assert.deepEqual([page.usage.builds.limitSeconds, page.usage.playground.limit], [3600, 100]);
            assert.deepEqual(page.apps.limits, { revisions: 60, handoffs: 3, downloads: 12 });
        }
        await h.deps.accounts.recordSegment({ run: plan, userId: dev.user.id, team: org, since: at - 15000, until: at }, 'web');
        const own = await h.page('usage', { workspace: h.owner.id });
        const group = await h.page('usage', { workspace: org });
        assert.equal(own.usage.builds.usedSeconds, 0);
        assert.ok(group.usage.builds.usedSeconds >= 15);
        assert.deepEqual(group.usage, (await h.page('usage', { workspace: org }, dev)).usage);
    }
});

test('MCP and members use one Free revision budget without a checkout', async () => {
    const h = await cloudHarness({ FREE_APP_REVISIONS: 2 });
    const id = await h.team('Studio', h.owner);
    const member = await h.member('2');
    await h.join(id, member, 'developer');
    const first = await h.assistant('create_app', { name: 'Made in ChatGPT' }, id);
    assert.equal(first.structuredContent.name, 'Made in ChatGPT');
    await h.studio('create_app', { name: 'From Cloud' }, id, { cookie: member.cookie });
    const usage = await h.page('usage', { workspace: id });
    assert.equal(usage.apps.used.revisions, 2);
    assert.equal(usage.usage.pending, undefined);
    assert.equal((await h.assistant('create_app', { name: 'Over budget' }, id)).isError, true);
    await h.studio('create_app', { name: 'Over budget' }, id, { cookie: member.cookie }, 429);
    assert.equal((await h.page('projects', { workspace: id }, member)).projects.length, 2);
    assert.equal(await h.db.prepare('SELECT count(*) AS n FROM checkouts').first('n'), 0);
    assert.equal(await h.db.prepare('SELECT count(*) AS n FROM subscriptions').first('n'), 0);
});

test('a free organization has shared limits and billing-only members cannot read projects', async () => {
    const h = await cloudHarness();
    const member = await h.member('2');
    const team = await h.team('Studio', h.owner);
    await h.join(team, member, 'billing');
    const free = await h.page('usage', { workspace: team });
    assert.equal(free.workspace.can.write, true);
    assert.equal(free.usage.subscription, undefined);
    assert.equal(free.usage.account.memberLimit, null);
    const personal = await h.page('usage');
    assert.deepEqual(free.usage.playground, personal.usage.playground);
    assert.equal(free.usage.builds.limitSeconds, personal.usage.builds.limitSeconds);
    assert.equal(free.usage.retention, 1);
    await h.page('usage', { workspace: team }, member, 404);
    assert.equal((await h.page('projects', { workspace: team }, member)).workspace.id, member.id);
});
