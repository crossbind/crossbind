import { organizationUsage } from './capacity.js';
import { nowOf } from './cloud-http.js';
import { accountType, usagePeriod } from './plans.js';

// A workspace's meters and plan: the day's compiles, the period's runner seconds, and the remaining quota.
export async function usage(context, access) {
    const { deps, env } = context;
    const { workspace: w, plan, allow } = access;
    allow('usage:read');
    const month = new Date(nowOf(context)).toISOString().slice(0, 7);
    const personal = w.kind === 'personal';
    const key = personal ? 'user:' + w.owner : 'team:' + w.id;
    const period = usagePeriod(!personal, nowOf(context));
    const [byImage, reservedSeconds, remaining] = await Promise.all([
        period ? organizationUsage(env.DB, w.owner, w.id, period)
            : deps.accounts.buildSeconds(String(w.owner), month),
        env.DB.prepare('SELECT coalesce(sum(seconds),0) AS n FROM runner_leases WHERE pool=? AND expires>?')
            .bind(key, nowOf(context)).first('n'),
        plan.daily ? deps.quota.remaining({ key, limit: plan.daily }) : 0,
    ]);
    const usedSeconds = Object.values(byImage).reduce((sum, n) => sum + n, 0);
    return {
        account: { id: w.id, type: accountType(w.kind), memberLimit: personal ? 1 : null },
        plan: plan.plan, retention: plan.retention,
        playground: { limit: plan.daily, remaining },
        builds: {
            month, period, byImage, usedSeconds, reservedSeconds, availableSeconds: Math.max(0, plan.seconds - usedSeconds - reservedSeconds),
            limitSeconds: plan.seconds, opensOn: plan.opensOn,
        },
    };
}
