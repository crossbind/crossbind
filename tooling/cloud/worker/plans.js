import { buildsOpenOn } from './accounts.js';
import { minAccountDays } from './oauth.js';
import { settingsOf } from './settings.js';

export const DAY = 86400000;
export const accountType = (kind) => kind === 'team' ? 'organization' : 'personal';
// Every workspace has the same limits. The owner's age determines when runner access opens.
export function freePlan(env) {
    const settings = settingsOf(env);
    const value = (name, fallback) => {
        const n = Number(env['FREE_' + name]);
        return Number.isSafeInteger(n) && n > 0 ? n : fallback;
    };
    return {
        plan: 'free',
        seconds: value('BUILD_SECONDS', settings.buildSecondsMonthly),
        daily: value('DAILY', settings.userDaily),
        snapshots: value('SNAPSHOTS', 3),
        uploads: value('UPLOADS', settings.snapshotUploadsDaily),
        retention: value('HISTORY_DAYS', 1),
        studio: {
            revisions: value('APP_REVISIONS', 60),
            handoffs: value('APP_HANDOFFS', 3),
            downloads: value('APP_DOWNLOADS', 12),
        },
    };
}

export function withEligibility(env, limits, owner, at) {
    const opensOn = buildsOpenOn(owner, minAccountDays(env), at);
    return opensOn ? { ...limits, opensOn, seconds: 0, daily: Math.min(settingsOf(env).newAccountDaily, limits.daily) } : limits;
}

export function personalLimits(env, user, at) {
    return withEligibility(env, freePlan(env), user, at);
}

// Organization usage is aggregated across members in usage_events. Free renews at UTC month boundaries.
export function usagePeriod(organization, at) {
    if (!organization) return;
    const date = new Date(at);
    const year = date.getUTCFullYear();
    const month = date.getUTCMonth();
    return { starts: Date.UTC(year, month, 1), ends: Date.UTC(year, month + 1, 1) };
}

export async function studioUsage(db, workspace, at, plan) {
    const day = Math.floor(at / DAY);
    const used = await db.prepare('SELECT revisions,handoffs,downloads FROM studio_usage WHERE workspace=? AND day=?')
        .bind(workspace, day).first() ?? { revisions: 0, handoffs: 0, downloads: 0 };
    return { used, limits: plan.studio, resets: (day + 1) * DAY };
}
