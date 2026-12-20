import { createAccounts } from './accounts.js';
import { freePlan, usagePeriod, withEligibility } from './plans.js';

// Keep each member's filesystem private even when several runners spend the same team budget.
export const poolOf = (userId, team) => team ? 'team:' + team : 'user:' + userId;
export const runnerOf = (userId, team) => team ? team + ':' + userId : userId;

export async function runnerPlan(env, userId, team, at) {
    let owner = userId;
    if (team) {
        const workspace = await env.DB.prepare(`SELECT w.id,w.owner FROM memberships m JOIN workspaces w ON w.id=m.workspace
            JOIN users u ON u.id=w.owner WHERE w.id=? AND w.kind='team' AND m.user_id=?
            AND m.role IN ('owner','admin','developer') AND u.blocked=0`).bind(team, userId).first();
        if (!workspace) return null;
        owner = workspace.owner;
    }
    const plan = withEligibility(env, freePlan(env), await createAccounts(env.DB).standing(owner), at);
    return { ...plan, period: usagePeriod(team, at) };
}

// Count only the part of a runner session inside this UTC month.
const overlap = '(min(ended,?3)-max(started,?2))/1000.0';
const filter = 'ended>?2 AND started<?3 AND (CASE WHEN ?4 IS NULL THEN team IS NULL AND user_id=?1 ELSE team=?4 END)';

export async function organizationUsage(db, userId, team, period) {
    const { results } = await db.prepare('SELECT image,sum(' + overlap + ') AS seconds FROM usage_events WHERE ' + filter + ' GROUP BY image')
        .bind(userId, period.starts, period.ends, team ?? null).all();
    return Object.fromEntries(results.map((row) => [row.image, row.seconds]));
}

// A single D1 write admits a minute across all images. One renewable lease per runner.
// Abandoned reservations expire even if the container never gets an onStop callback.
export async function reserve(db, userId, team, image, plan, settings, at) {
    const day = new Date(at).toISOString().slice(0, 10);
    const month = day.slice(0, 7);
    const pool = poolOf(userId, team);
    const slot = userId + ':' + image;
    const available = await db.prepare(`WITH held AS (
            SELECT coalesce(sum(seconds),0) AS total, coalesce(sum(CASE WHEN pool=?5 THEN seconds ELSE 0 END),0) AS mine
            FROM runner_leases WHERE expires>?7 AND NOT (pool=?5 AND slot=?6)
        ), budget AS (
            SELECT min(
                ?8 - mine - CASE WHEN ?2 IS NULL THEN
                    (SELECT coalesce(sum(seconds),0) FROM build_usage WHERE user_id=?1 AND month=?9)
                    ELSE (SELECT coalesce(sum(${overlap}),0) FROM usage_events WHERE ${filter}) END,
                ?10 - total - coalesce((SELECT seconds FROM build_totals WHERE period=?9),0),
                ?11 - total - coalesce((SELECT seconds FROM build_totals WHERE period=?12),0),
                60
            ) AS remaining FROM held
        )
        INSERT INTO runner_leases SELECT ?5,?6,remaining,?7+180000 FROM budget WHERE remaining>0
        ON CONFLICT(pool,slot) DO UPDATE SET seconds=excluded.seconds,expires=excluded.expires RETURNING seconds`)
        .bind(userId, plan.period?.starts ?? null, plan.period?.ends ?? null, team ?? null, pool, slot, at, plan.seconds, month,
            settings.globalBuildSeconds, settings.globalDailySeconds, day).first();
    return available?.seconds ?? 0;
}

export async function release(db, userId, team, image) {
    await db.prepare('DELETE FROM runner_leases WHERE pool=? AND slot=?').bind(poolOf(userId, team), userId + ':' + image).run();
}
