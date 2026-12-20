// What a user's cloud runner costs: the time its container is up, from start to stop, added to D1 every minute so
// the allowances hold while a build runs, not only after it. Time up is what Cloudflare bills, and time in steps
// alone could be gamed: a one-second step every few minutes would keep a container up for free.

// storage: the Durable Object's, holding the running segment. limits: seconds for the user's month, everyone's month
// and everyone's day; the last keeps a few accounts from spending the month in a day.
export function createMeter({
    storage, accounts, image, limits, now = () => Date.now(),
}) {
    const spentOn = (budget) => {
        if (budget.everyone >= limits.globalSeconds) return 'global';
        if (budget.today >= limits.globalDailySeconds) return 'today';
        if (budget.mine >= limits.userSeconds) return 'quota';
        return null;
    };

    async function flush() {
        let segment = await storage.get('segment');
        if (!segment) return { exhausted: false };
        const at = now();
        // Persist the exact interval before D1. Replay it verbatim after a lost acknowledgement.
        while (segment.until || segment.since < at) {
            if (!segment.until) {
                segment = { ...segment, run: segment.run ?? crypto.randomUUID(), until: at };
                await storage.put({ segment });
            }
            await accounts.recordSegment(segment, image);
            segment = { run: segment.run, userId: segment.userId, team: segment.team ?? null, since: segment.until };
            await storage.put({ segment });
        }
        const budget = await accounts.buildBudget(segment.userId, at);
        if (segment.team) budget.mine = 0; // The lease renewal checks the shared organization quota.
        return { exhausted: spentOn(budget) !== null };
    }

    return {
        async mayStart(userId) {
            const reason = spentOn(await accounts.buildBudget(userId, now()));
            return reason ? { ok: false, reason } : { ok: true };
        },

        async begin(userId, team = null) {
            await storage.put({ segment: { userId, team, since: now(), run: crypto.randomUUID() } });
        },

        flush,

        async end() {
            const outcome = await flush();
            await storage.delete(['segment']);
            return outcome;
        },
    };
}
