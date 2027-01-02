// The preview's live project and its snapshot share an origin and the account later deleted.
// The remaining suites create their own projects and need just a signed-in app.
// Grouped by elapsed Android E2E time, with the slowest check (indicator) on its own.
const suites = {
    sessions: ['sessions', 'snapshot'],
    navigation: ['back', 'taken', 'keyboard'],
    consents: ['consents', 'clearing'],
    indicator: ['indicator'],
    permissions: ['permissions', 'pickers'],
};

export function projectChecks(names) {
    if (!names) return Object.values(suites).flat();
    return names.split(',').flatMap((suite) => {
        if (!Object.hasOwn(suites, suite)) throw new Error(`Unknown projects suite: ${suite}`);
        return suites[suite];
    });
}
