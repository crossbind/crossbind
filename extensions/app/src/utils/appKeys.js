// An option of the app by its path, as app({ … }) in crossbind.config.js takes it: window.width is app({ window: { width } }).
export const appOptionName = (option) => `app({ ${option.split('.').reduceRight((inner, key) => (inner ? `${key}: { ${inner} }` : key), '')} })`;

// Extensions take their own options in their calls.
const APP_KEYS = ['category', 'copyright', 'encryption', 'fileTypes', 'files', 'icon', 'id', 'ios', 'jobs', 'languages', 'links', 'macos', 'name',
    'permissions', 'privacy', 'team', 'urlSchemes', 'window'];

export function checkedAppKeys(app) {
    if ('without' in app) throw new Error('crossbind: app({ without }) in crossbind.config.js is no longer read: name what to leave out in without, beside the libraries it leaves out.');
    const unread = Object.keys(app).find((key) => !APP_KEYS.includes(key));
    if (unread) {
        throw new Error(`crossbind: ${appOptionName(unread)} in crossbind.config.js is none of app's options: app takes ${APP_KEYS.join(', ')}. An extension takes its own options in its call, as extensions: [acme({ … })].`);
    }
    checkedJobs(app.jobs);
    return app;
}

export function checkedJobs(jobs) {
    if (jobs === undefined) return null;
    const fields = ['workers', 'maxOutstanding', 'bufferBudgetBytes'];
    if (!jobs || typeof jobs !== 'object' || Array.isArray(jobs) || Object.keys(jobs).some(key => !fields.includes(key))) {
        throw new Error(`crossbind: app({ jobs }) takes an object with ${fields.join(', ')}.`);
    }
    const { workers, maxOutstanding, bufferBudgetBytes } = jobs;
    const policy = { workers, maxOutstanding, bufferBudgetBytes };
    for (const key of fields) {
        if (!Number.isSafeInteger(policy[key]) || policy[key] <= 0) {
            throw new Error(`crossbind: ${appOptionName(`jobs.${key}`)} takes a positive safe integer.`);
        }
    }
    if (workers > maxOutstanding) throw new Error('crossbind: app({ jobs }) workers cannot exceed maxOutstanding.');
    return policy;
}
