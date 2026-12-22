import { setTimeout as sleep } from 'node:timers/promises';
import { githubApi, runAsScript, setOutput } from '../ci/github-api.mjs';

// Only the workflow's read-only verified job knows the ID that assembly gave both verification
// matrices. A matching artifact name, or a green job in a previous attempt, cannot authorize a write.
const PREFIX = 'Verified npm train (artifact ';
const POLL_MS = 20_000;

async function attemptJobs(api, endpoint) {
    const jobs = [];
    for (let page = 1; ; page++) {
        const result = await api(`${endpoint}?per_page=100&page=${page}`);
        jobs.push(...result.jobs);
        if (jobs.length >= result.total_count) return jobs;
        if (!result.jobs.length) throw new Error('GitHub returned an incomplete job list.');
    }
}

export async function waitForVerifiedTrain({ api, repository, run, attempt, sha, pause = sleep }) {
    const endpoint = `repos/${repository}/actions/runs/${run}/attempts/${attempt}/jobs`;
    let errors = 0;
    let missing = 0;
    for (;;) {
        let jobs;
        try {
            jobs = await attemptJobs(api, endpoint);
            errors = 0;
        } catch (error) {
            if (++errors >= 4) throw error;
            console.warn(`Could not read release jobs, retrying: ${error.message}`);
            await pause(POLL_MS);
            continue;
        }
        const failed = jobs.find((job) => job.status === 'completed' && !['success', 'skipped'].includes(job.conclusion));
        if (failed) throw new Error(`${failed.name} ended in ${failed.conclusion}. Refusing publication.`);
        const matches = jobs.filter((job) => job.name.startsWith(PREFIX));
        if (matches.length > 1) throw new Error('Multiple verification jobs for this release attempt.');
        const [job] = matches;
        if (job?.status === 'completed') {
            if (String(job.run_id) !== run || String(job.run_attempt) !== attempt || job.head_sha !== sha || job.conclusion !== 'success') {
                throw new Error('No successful verification of this release commit and attempt.');
            }
            const id = /^([1-9]\d*)\)$/.exec(job.name.slice(PREFIX.length))?.[1];
            if (!id) throw new Error('The verification job did not identify a train artifact.');
            return id;
        }
        // The API can briefly show the previous job finishing before its dependent is queued.
        // A publish-only retry will never get a new verification job.
        const running = jobs.some((item) => item.name !== 'Publish exact npm tarballs' && item.status !== 'completed');
        missing = job || running ? 0 : missing + 1;
        if (missing >= 7) {
            throw new Error('No verification job in this attempt. Re-run all jobs to verify the train before publishing.');
        }
        await pause(POLL_MS);
    }
}

runAsScript(import.meta.url, async () => {
    const { GITHUB_REPOSITORY: repository, GITHUB_RUN_ID: run, GITHUB_RUN_ATTEMPT: attempt, GITHUB_SHA: sha } = process.env;
    console.log(`Waiting for verification of ${sha} in ${repository} run ${run}, attempt ${attempt}.`);
    const id = await waitForVerifiedTrain({ api: githubApi(), repository, run, attempt, sha });
    setOutput('artifact-id', id);
});
