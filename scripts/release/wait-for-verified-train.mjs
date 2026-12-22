import { setTimeout as sleep } from 'node:timers/promises';
import { githubApi, runAsScript, setOutput } from '../ci/github-api.mjs';

// The read-only verification job records the artifact that assembly gave both matrices.
const PREFIX = 'Verified npm train (artifact ';
const PUBLISH = 'Publish exact npm tarballs';
const POLL_MS = 20_000;

async function read({ api, pause }, endpoint) {
    for (let tries = 1; ; tries++) {
        try {
            return await api(endpoint);
        } catch (error) {
            if (tries >= 4) throw error;
            console.warn(`Could not read release status, retrying: ${error.message}`);
            await pause(POLL_MS);
        }
    }
}

async function attemptJobs(context, attempt) {
    const endpoint = `repos/${context.repository}/actions/runs/${context.run}/attempts/${attempt}/jobs`;
    const jobs = [];
    for (let page = 1; ; page++) {
        const result = await read(context, `${endpoint}?per_page=100&page=${page}`);
        if (!Number.isSafeInteger(result.total_count)) throw new Error('GitHub did not report the number of release jobs.');
        jobs.push(...result.jobs);
        if (jobs.length === result.total_count) return jobs;
        if (!result.jobs.length || jobs.length > result.total_count) throw new Error('GitHub returned an incomplete job list.');
    }
}

function matchesAttempt(job, { run, sha }, attempt) {
    return String(job.run_id) === run && String(job.run_attempt) === String(attempt) && job.head_sha === sha;
}

function verifiedArtifact(jobs, context, attempt) {
    const failed = jobs.find((job) => job.status === 'completed' && !['success', 'skipped'].includes(job.conclusion));
    if (failed) throw new Error(`${failed.name} ended in ${failed.conclusion}. Refusing publication.`);
    const matches = jobs.filter((job) => job.name.startsWith(PREFIX));
    if (matches.length > 1) throw new Error('Multiple verification jobs for this release attempt.');
    const [job] = matches;
    if (job?.status !== 'completed') return null;
    if (!matchesAttempt(job, context, attempt) || job.conclusion !== 'success') {
        throw new Error('No successful verification of this release commit and attempt.');
    }
    const id = /^([1-9]\d*)\)$/.exec(job.name.slice(PREFIX.length))?.[1];
    if (!id) throw new Error('The verification job did not identify a train artifact.');
    return id;
}

// A publish-only retry can follow several failed publication attempts. Stop at the first
// attempt with any other jobs, even if an older attempt has a successful verification.
async function previousTrain(context) {
    for (let previous = Number(context.attempt) - 1; previous >= Number(context.planAttempt); previous--) {
        const jobs = await attemptJobs(context, previous);
        const publishers = jobs.filter((job) => job.name === PUBLISH);
        const [publisher] = publishers;
        if (
            publishers.length !== 1 ||
            !matchesAttempt(publisher, context, previous) ||
            publisher.status !== 'completed' ||
            !['failure', 'cancelled', 'timed_out'].includes(publisher.conclusion)
        ) {
            break;
        }
        if (jobs.length === 1) continue;
        const checks = jobs.filter((job) => job !== publisher);
        if (checks.some((job) => job.status !== 'completed')) break;
        const id = verifiedArtifact(checks, context, previous);
        if (!id) break;
        const artifact = await read(context, `repos/${context.repository}/actions/artifacts/${id}`);
        if (
            String(artifact.id) !== id ||
            artifact.expired !== false ||
            artifact.name !== `workspace-release-train-${context.sha}` ||
            String(artifact.workflow_run?.id) !== context.run ||
            artifact.workflow_run.head_sha !== context.sha ||
            !/^sha256:[a-f0-9]{64}$/.test(artifact.digest)
        ) {
            throw new Error('Verified train artifact is expired or does not match this run and commit.');
        }
        console.log(`Resuming publication of verified artifact ${id} from attempt ${previous}.`);
        return id;
    }
    throw new Error('No verified train for this publish-only retry. Re-run all jobs.');
}

export async function waitForVerifiedTrain({ api, repository, run, attempt, planAttempt, sha, pause = sleep }) {
    if (!/^[1-9]\d*$/.test(planAttempt) || !/^[1-9]\d*$/.test(attempt) || Number(planAttempt) > Number(attempt)) {
        throw new Error('Invalid release plan attempt.');
    }
    const context = { api, repository, run, attempt, planAttempt, sha, pause };
    let missing = 0;
    let canResume = Number(planAttempt) < Number(attempt);
    for (;;) {
        const jobs = await attemptJobs(context, attempt);
        const id = verifiedArtifact(jobs, context, attempt);
        if (id) return id;
        if (jobs.some((job) => job.name !== PUBLISH)) canResume = false;
        const [publisher] = jobs;
        if (canResume && jobs.length === 1 && publisher.status === 'in_progress' && matchesAttempt(publisher, context, attempt)) {
            return previousTrain(context);
        }
        // The API can briefly show the previous job finishing before its dependent is queued.
        const running = jobs.some((item) => item.name !== PUBLISH && item.status !== 'completed');
        missing = running ? 0 : missing + 1;
        if (missing >= 7) {
            throw new Error('No verification job in this attempt. Re-run all jobs to verify the train before publishing.');
        }
        await pause(POLL_MS);
    }
}

runAsScript(import.meta.url, async () => {
    const { GITHUB_REPOSITORY: repository, GITHUB_RUN_ID: run, GITHUB_RUN_ATTEMPT: attempt, GITHUB_SHA: sha } = process.env;
    console.log(`Waiting for verification of ${sha} in ${repository} run ${run}, attempt ${attempt}.`);
    const id = await waitForVerifiedTrain({ api: githubApi(), repository, run, attempt, sha, planAttempt: process.env.PLAN_ATTEMPT });
    setOutput('artifact-id', id);
});
