import { ENGLISH } from './text.js';

// A compile's answer as the playground compiler gives it (tooling/cloud/worker), { status, ...body }: a 200 holds the
// module, or the build's log and why it failed; another status holds the service's words and whether signing in would
// help. A run takes the module from it, or the notice for its user and the build's log.

function failureNotice(reason, t) {
    const notices = {
        compile: t('The build failed; its log is in the console.'),
        timeout: t('The compile ran out of time.'),
        memory: t('The compile ran out of memory.'),
        output: t('The build printed too much or left no module.'),
    };
    return Object.hasOwn(notices, reason) ? notices[reason] : t('The build failed.');
}

export function compiled(answer, { t } = ENGLISH) {
    if (answer.status !== 200) {
        return { notice: { text: answer.error ?? t('The playground answered {status}.', { status: answer.status }), login: Boolean(answer.login) } };
    }
    if (!answer.ok) return { notice: { text: failureNotice(answer.reason, t) }, log: answer.log };
    return { module: answer };
}
