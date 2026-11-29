// After a preview ends, whichever way it ended, the app's page that shows has its own history alone, back and forward:
// on Android its history holds that page, and the first Back on it leaves the app, the launcher resumed, as Back does
// before any preview. Elsewhere, what the app's page's own history.back() brings after an end, as a context menu's Back
// or Alt+Left does, is noted (docs/known-issues.md).
import { spawnSync } from 'node:child_process';
import { indicatorsOn } from './indicator.mjs';
import { questionsOn } from './questions.mjs';

const LOAD_MS = 180000;
const POLL_MS = 300;
const LEFT_MS = 15000;
const SETTLED_MS = 5000;
const TOOL_MS = 30000;
const CLEAR = "Clear this project's data…";
const questionOf = (name) => `Remove what “${name}” keeps on this device: its storage and its permissions?`;
const sleep = (ms) => new Promise((done) => { setTimeout(done, ms); });

function expect(isHeld, problem) {
    if (!isHeld) throw new Error(problem);
}

export async function checkBack(run) {
    const {
        platform, endpoint, openSession, stepsProject, stepsSnapshot, cloud, handLink, relaunch, adb, applicationId,
    } = run;
    const indicators = indicatorsOn(run);
    const questions = questionsOn(run);
    const step = async (role, what) => {
        const answered = await endpoint.step(role, what);
        expect(answered.error === undefined, `the ${role}'s page's ${what.do}: ${answered.error}`);
        return answered.value;
    };
    const appLoaded = (what) => endpoint.waitForNote((note) => note.role === 'app' && note.loaded, LOAD_MS, what);
    // A project of its own for each end, as a clearing removes what it opened.
    const opened = async (name) => {
        const project = await stepsProject(name);
        await openSession(project.session, project.origin);
        return project;
    };

    // What the app's page's own history.back() brings once a preview ended: the roles of the pages that start, and
    // whether the app's page loads again. A page that leaves the app's page without one, as onto an error, is ended
    // by a start of the app again.
    async function appBack() {
        await opened('e2e back after an end');
        const back = appLoaded("the app's page after Close preview");
        await indicators.press('project', 'Close preview');
        await back;
        const { length } = await step('app', { do: 'history' });
        const from = endpoint.notes.length;
        await step('app', { do: 'back' });
        await sleep(SETTLED_MS);
        const since = endpoint.notes.slice(from);
        const isLoaded = since.some((note) => note.role === 'app' && note.loaded);
        const shown = { length, pages: since.filter((note) => note.event === 'page').map((note) => note.role || 'none'), appLoadedAgain: isLoaded };
        if (!isLoaded && shown.pages.length > 0) await relaunch();
        return shown;
    }
    if (platform !== 'android') return { appBack: await appBack() };

    const adbShell = (...args) => spawnSync(adb(), ['shell', ...args], { encoding: 'utf8', timeout: TOOL_MS });
    const resumed = () => /topResumedActivity=\S+ \S+ (\S+)\//.exec(adbShell('dumpsys', 'activity', 'activities').stdout ?? '')?.[1] ?? null;
    // The end: the app's page back, its history its own alone; then Back leaves the app, which starts again for the next.
    async function leavesAfter(what, end) {
        const back = appLoaded(`the app's page after ${what}`);
        await end();
        await back;
        const { length } = await step('app', { do: 'history' });
        expect(length === 1, `after ${what} the app's page has ${length} entries in its history, not its own alone`);
        await indicators.back('app');
        // A moment with no activity resumed, between the app's and the next, or a read that took too long, is no leave.
        const deadline = Date.now() + LEFT_MS;
        let shown = resumed();
        while (shown === null || shown === applicationId()) {
            expect(Date.now() < deadline, `Back on the app's page after ${what} did not leave the app: ${shown ?? 'no activity'} is resumed`);
            await sleep(POLL_MS);
            shown = resumed();
        }
        await relaunch();
        return shown;
    }

    const report = { appBack: await appBack(), leaves: {} };
    const { leaves } = report;
    await opened('e2e back after Close preview');
    leaves.closePreview = await leavesAfter('Close preview', () => indicators.press('project', 'Close preview'));
    await opened('e2e back after Clear');
    leaves.clear = await leavesAfter('Clear', async () => {
        await indicators.press('project', CLEAR);
        await questions.press('project', 'Clear', questionOf('e2e back after Clear'));
    });
    await opened('e2e back after Back');
    leaves.back = await leavesAfter("Back at the project's first entry", () => indicators.back('project'));
    const linked = await opened('e2e back after a link');
    leaves.link = await leavesAfter('a link', async () => {
        await step('project', { do: 'stop' });
        await handLink(linked.session.id);
    });
    const snapshot = stepsSnapshot('e2e back after a snapshot gone');
    await openSession(snapshot.session, snapshot.origin);
    leaves.gone = await leavesAfter('a snapshot gone, at Reload', () => {
        cloud.remove(snapshot.session.id);
        return indicators.press('project', 'Reload');
    });
    await opened('e2e back after history.back');
    leaves.historyBack = await leavesAfter("the project's history.back() past its first entry", () => step('project', { do: 'navigate', n: -1 }));
    await opened('e2e back after history.go -2');
    const second = endpoint.waitForNote((note) => note.role === 'project' && note.loaded && note.path === '/second.html', LOAD_MS, "the project's second page");
    await step('project', { do: 'navigate', path: '/second.html' });
    await second;
    leaves.historyGo = await leavesAfter("the project's history.go(-2) past its first entry", () => step('project', { do: 'navigate', n: -2 }));
    return report;
}
