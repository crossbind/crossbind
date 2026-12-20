// The public job omits its serialized binding. The Worker alone decides if approval is available.
export function handoffView(job, destination, valid, origin) {
    const state = job.state !== 'canceled' && !valid ? 'expired' : job.state;
    const approvalUrl = ['pending', 'reviewed'].includes(state) ? origin + '/handoff/' + job.id : undefined;
    return { ...job, state, destination, approvalUrl };
}
