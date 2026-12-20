import { ENGLISH } from './text.js';

// A 200 response contains either the compiled module or the build log and failure reason.
// Other statuses carry a service message and indicate whether signing in would help.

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
