import { githubApi, option, runAsScript, setOutput } from './github-api.mjs';

// GitHub's annotation on a job that no runner took, which then ran no step.
const NO_RUNNER = 'was not acquired by Runner';
const STOPPED = new Set(['failure', 'cancelled', 'timed_out']);

function idOption(name) {
    const value = option(name);
    if (!/^[1-9]\d*$/.test(value)) throw new Error(`${name} ${value} is not a number.`);
    return Number(value);
}

async function stoppedJobs({ api, repository, run, attempt }) {
    const { jobs } = await api(`repos/${repository}/actions/runs/${run}/attempts/${attempt}/jobs?per_page=100`);
    return jobs.filter((job) => STOPPED.has(job.conclusion));
}

// A frozen VM leaves the last step in progress. Only retry a cancelled run if every stopped job
// hit its job limit, so a manual cancellation can never be swept up in a multi-job retry.
export async function buildTimeouts({ api, repository, run, workflow }) {
    const stopped = await stoppedJobs({ api, repository, run, attempt: 1 });
    for (const job of stopped) {
        const windows = workflow === 'build windows' && job.name.startsWith('build (');
        const ios = workflow === 'test ios sample' && job.name === 'build';
        if (!windows && !ios) return [];
        if (job.conclusion === 'timed_out') continue;
        if (job.conclusion !== 'cancelled') return [];
        const annotations = await api(`repos/${repository}/check-runs/${job.id}/annotations`);
        if (!annotations.some(({ message }) => /^The job has exceeded the maximum execution time of \d+m\d+s\.?$/.test(message))) return [];
    }
    return stopped.map((job) => job.id);
}

// Whether no runner took any job the attempt stopped: a rerun then tests nothing a second time.
export async function onlyLostRunners({ api, repository, run, attempt }) {
    const stopped = await stoppedJobs({ api, repository, run, attempt });
    if (stopped.length === 0) return { lost: false, reason: `attempt ${attempt} of run ${run} stopped no job` };
    const ran = stopped.find((job) => job.steps.length > 0);
    if (ran) return { lost: false, reason: `${ran.name} ran and ended in ${ran.conclusion}` };
    for (const job of stopped) {
        const annotations = await api(`repos/${repository}/check-runs/${job.id}/annotations`);
        if (!annotations.some(({ message }) => message.includes(NO_RUNNER))) {
            return { lost: false, reason: `${job.name} stopped before it ran, but not for want of a runner` };
        }
    }
    return { lost: true, reason: `no runner took ${stopped.map((job) => job.name).join(', ')}` };
}

runAsScript(import.meta.url, async () => {
    const options = {
        api: githubApi(),
        repository: option('--repository'),
        run: idOption('--run'),
        attempt: idOption('--attempt'),
    };
    if (options.attempt === 1) {
        const jobs = await buildTimeouts({ ...options, workflow: option('--workflow-name') });
        console.log(jobs.length ? `Builds that timed out: ${jobs.join(', ')}` : 'No build timeout retry.');
        if (jobs.length === 1) setOutput('job', jobs[0]);
        setOutput('rerun', String(jobs.length > 0));
        return;
    }
    const { lost, reason } = await onlyLostRunners(options);
    console.log(reason);
    setOutput('rerun', String(lost));
});
