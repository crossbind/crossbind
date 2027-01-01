import { COMPILE_OFF } from '../src/parts.js';
import { PROJECTS_FUNCTIONS } from './functions.js';
import { sweepProblems } from './stand-in.mjs';
import { TEST_ID } from './test-build.mjs';

// What the flow's part of the account, Projects and Settings reported (e2e/account.js), each held to its rule: the
// page's own words where the drawing has them, the extension's words where it gives them, as it gives them. In a build
// without Projects a check that a step of Projects feeds does not run, and is named as not run: none passes for want
// of its report.

const MAIN = 'made-up-e2e';
const DEV = 'crossbind-e2e-app-preview';
const SIGNED_OUT = 'Sign in to open your projects on this device.';
const NOT_SIGNED_IN = 'Not signed in';
const EMPTY = 'No preview is running. Run crossbind app preview in your project.';
const NO_LIST = "Projects needs the network to read your account's list.";
const GONE = "This snapshot is no longer on your account's list.";
const NO_PREVIEW = 'This link opens no preview.';
const SIGN_IN_TO_COMPILE = 'Sign in to compile your own C++ and Rust. The samples run as they are.';
const SIGN_IN_TO_DELETE = 'Sign in again to delete your account.';
const ENDED = 'This sign-in has ended; start it again in the app.';
const WAITING = 'Finish signing in on the page that opened.';

export function accountProblems({
    one, terminal, names, secrets, output, isPhone, isAndroid, canPressMenu, hasProjects,
}) {
    const problems = [];
    const notRun = [];
    const check = (isHeld, problem) => {
        if (!isHeld) problems.push(problem);
    };
    // A check of what Projects alone shows, which runs with Projects and is named as not run without them.
    const ofProjects = (name, run) => {
        if (hasProjects) run();
        else notRun.push(name);
    };
    const shown = (value) => JSON.stringify(value);

    const out = one('SIGNEDOUT');
    ofProjects('Projects signed out', () => check(out?.projects?.hint === SIGNED_OUT && out.projects.signIn && out.projects.side === null, `Projects signed out showed ${shown(out?.projects)}`));
    // The projects this device opened before stay listed signed out, as their data stays on the device.
    check(out?.settings.row === NOT_SIGNED_IN && out.settings.labels[0] === 'Account' && out.settings.labels.at(-1) === 'About', `Settings signed out showed ${shown(out?.settings)}`);
    check(out?.bench.runOff === true && out.bench.why === COMPILE_OFF.playground && out.bench.signIn, `a C++ edit signed out left the bench ${shown(out?.bench)}`);

    const signIn = one('SIGNIN');
    check(signIn?.refused === ENDED, `a code that had ended read ${shown(signIn?.refused)}`);
    check(signIn?.waiting === WAITING, `the sheet of a sign-in under way read ${shown(signIn?.waiting)}`);
    // Signed out where the sign-in began: Projects' words, or Settings' without Projects; and on Windows and Linux the
    // loopback closed with the sign-in.
    const isSignedOut = hasProjects ? signIn?.cancelled.hint === SIGNED_OUT : signIn?.cancelled.row === NOT_SIGNED_IN;
    check(signIn?.cancelled.wayBack.answers !== true && isSignedOut, `Cancel left the sign-in's loopback taking requests, or the page signed in: ${shown(signIn?.cancelled)}`);
    check(signIn?.over.warn === null && signIn.over.sheets === 1, `a sign-in started over another showed ${shown(signIn?.over)}`);
    const empty = signIn?.empty;
    check(empty?.settings === 'empty-e2e', `the empty account's name in Settings read ${shown(empty?.settings)}`);
    ofProjects('Projects of an empty account', () => check(empty?.hint === EMPTY && empty.side === 'empty-e2e' && empty.refresh, `the empty account showed ${shown(empty)}`));
    check(signIn?.signedOut === NOT_SIGNED_IN, `Sign out left Settings ${signIn?.signedOut}`);

    const several = one('ACCOUNTS');
    const [MAIN_USED, BOTH_EMPTY, BOTH_MAIN] = [[MAIN], ['empty-e2e', MAIN], ['empty-e2e', MAIN]].map((names, at) => names.map((name) => ({ name, isUsed: name === [MAIN, 'empty-e2e', MAIN][at] })));
    check(shown(several?.one) === shown(MAIN_USED) && shown(several.added.listed) === shown(BOTH_EMPTY) && shown(several.chosen.listed) === shown(BOTH_MAIN)
        && shown(several.left) === shown(MAIN_USED), `a second account added, chosen between and signed out left Settings ${shown(several)}`);
    ofProjects('the list of each account in use', () => check(several?.added.projects.side === 'empty-e2e' && several.added.projects.hint === EMPTY && several.added.projects.rows === 0
        && several.chosen.projects.side === MAIN && several.chosen.projects.rows > 0, `the accounts' lists showed ${shown([several?.added.projects, several?.chosen.projects])}`));

    const waited = one('LINKWAITED');
    ofProjects('a link signed out waits for the sign-in', () => check(waited?.waiting.signIn && !waited.waiting.sheet, `a link signed out did not wait for the sign-in: ${shown(waited?.waiting)}`));
    ofProjects("a link's sheet checked in no hidden area", () => check(waited?.hidden.openInHidden === 0 && waited.hidden.took, `a sign-in made from Settings with a link waiting left ${shown(waited?.hidden)}`));
    const opened = one('LINKOPENED');
    ofProjects("the dev session's Open sheet", () => check(opened?.lines.title === `Open ${DEV}?` && shown(opened.lines.terms) === shown(['Runs as', 'From']) && opened.lines.lines[0] === MAIN
        && /^\S+:\d+, this network$/.test(opened.lines.lines[1]) && !opened.lines.remove, `the dev session's Open sheet read ${shown(opened?.lines)}`));

    const tv = one('TV');
    const isAsked = ({ asked }) => asked.code && asked.label === 'crossbind app 1.0.0 on Android TV 12 · Türkiye' && asked.account === MAIN;
    ofProjects("a TV's sign-in, approved and denied", () => check(tv && isAsked(tv.near) && isAsked(tv.far)
        && shown(tv.near.answered) === shown({ number: null, words: 'Approved. Your TV signs in now.', status: 'approved', account: MAIN })
        && shown(tv.far.answered) === shown({ number: '53', words: 'Type this number on your TV. It gets one try.', status: 'approved', account: MAIN })
        && shown(tv.denied) === shown({ status: 'denied', account: MAIN }), `a TV's sign-in showed ${shown(tv)}`));

    const listed = one('LIST');
    const row = (name) => listed?.rows.find((each) => each.name === name);
    ofProjects('the list', () => check(listed?.side === MAIN && /^\S+:\d+$/.test(row(DEV)?.sub ?? '') && row('e2e snapshot')?.sub === 'snapshot v1', `the list read ${shown(listed)}`));
    const read = one('LISTREAD');
    const team = one('ORGANIZATION');
    ofProjects('an organization viewer sees the app separately, without a delete action', () => check(
        team?.role === 'Viewer' && team.rows.length === 1 && team.rows[0].name === 'Notes' && team.rows[0].sub === 'App v2'
        && team.sheet.lines[0] === MAIN && team.sheet.lines[1] === 'Design · v2' && !team.sheet.remove,
        `the organization showed ${shown(team)}`));
    ofProjects('the list read by no timer', () => check(read?.quiet === 1 + read?.actives && read.refreshed === 1,
        `with Projects showing for a minute the list was read ${read?.quiet} times, the app brought to the front ${read?.actives} times in it, and ${read?.refreshed} at Refresh`));
    ofProjects('a list that could not be read', () => check(read?.failure === NO_LIST, `a list that could not be read showed ${read?.failure}`));

    const failures = one('FAILURES');
    const words = failures?.words ?? {};
    ofProjects("another account's source", () => check(/runs as other-e2e, and this app is signed in as made-up-e2e: sign in to the same account on both\.$/.test(words.other?.words ?? '') && words.other.title === 'e2e other account', `another account's source read ${shown(words.other)}`));
    ofProjects('an older protocol', () => check(words.older?.words === "this project's crossbind is older than this app takes (protocol 0, from 1): update crossbind in the project: pnpm up crossbind", `an older protocol read ${shown(words.older)}`));
    ofProjects('a newer protocol', () => check(words.newer?.words === "this project's crossbind is newer than this app (protocol 2, up to 1): update the crossbind app", `a newer protocol read ${shown(words.newer)}`));
    ofProjects('a source that is no preview', () => check(/ is no crossbind preview: run crossbind app preview in the project$/.test(words.none?.words ?? ''), `a source that is no preview read ${shown(words.none)}`));
    ofProjects('a link to a session off the list', () => check(words.unlisted?.words === `This preview is not on ${MAIN}'s list. It ended, or it runs as another account: sign in to the same account here and in crossbind app preview.` && words.unlisted.title === null,
        `a link to a session off the list read ${shown(words.unlisted)}`));
    ofProjects('a link that names no session', () => check(words.noSession === NO_PREVIEW, `a link that names no session read ${words.noSession}`));
    ofProjects('a second tap while a check goes', () => check(failures?.second.title === 'Open e2e plain project?' && failures.second.sheets === 1, `a second tap while a check went read ${shown(failures?.second)}`));
    const asked = failures?.asked ?? {};
    ofProjects("a source asked for the session's check alone", () => {
        for (const key of ['plain', 'other', 'older', 'none']) check(shown(asked[key]) === shown(['/__crossbind/session']), `${key}'s source was asked ${shown(asked[key])}, not its check alone`);
        check(shown(asked.newer) === '[]', `a session of a newer protocol's source was asked ${shown(asked.newer)}`);
    });

    const compiled = one('COMPILED');
    check(compiled?.compiling.words === 'Compiling…' && compiled.compiling.runOff && !compiled.compiling.packages, `a compile under way showed ${shown(compiled?.compiling)}`);
    check(compiled?.module.lines.includes('Hello, crossbind!') && compiled.module.left === '18 compiles left today' && compiled.module.sent.edited, `a compile signed in showed ${shown(compiled?.module)}`);
    const log = compiled?.failed.lines.map((line) => line.text).join('\n') ?? '';
    check(log.includes("error: expected ';' after return statement") && compiled.failed.lines.every((line) => line.isError) && compiled.failed.notice === null, `a build that failed showed ${shown(compiled?.failed)}`);
    check(compiled?.unreachable.notice === 'Compiling needs the network. The samples run as they are.', `a compile with the network off showed ${shown(compiled?.unreachable)}`);
    check(compiled?.last.notice === "That was today's last compile (100 a day).", `the day's last compile showed ${shown(compiled?.last)}`);
    check(compiled?.learn.lines.some((line) => line.text === 'Hello, crossbind!'), `a compile in a step of Learn showed ${shown(compiled?.learn)}`);
    check(compiled?.signedOut.notice === SIGN_IN_TO_COMPILE && compiled.signedOut.why === COMPILE_OFF.playground && compiled.signedOut.runOff, `a compile the cloud answered 401 left ${shown(compiled?.signedOut)}`);

    const packages = one('PACKAGES');
    check(packages?.lines.sqlite3 === "import { sqlite3_libversion } from '@crossbind/extension-sqlite3/sqlite3.h';" && packages.lines.zlib === '#include <zlib.h>', `the packages' lines read ${shown(packages?.lines)}`);
    check(packages?.tabs.includes('crossbind.config.js') && packages.main === packages.lines.sqlite3 && packages.removed, `the packages added showed ${shown(packages)}`);
    check(packages?.full.hint === 'A project uses 8 packages at most.' && packages.full.addOff === true, `eight packages showed ${shown(packages?.full)}`);

    const snapshot = one('SNAPSHOTSHEET');
    ofProjects("the snapshot's Open sheet", () => check(snapshot?.lines.title === 'Open e2e snapshot?' && snapshot.lines.lines[0] === MAIN && snapshot.lines.lines[1] === 'snapshot v1' && snapshot.lines.remove, `the snapshot's Open sheet read ${shown(snapshot?.lines)}`));
    ofProjects("the snapshot's removal asked, and kept", () => check(snapshot?.asked === 'Remove e2e snapshot’s snapshot from crossbind cloud?' && snapshot.kept, `the snapshot's removal asked ${shown(snapshot)}`));
    ofProjects('a snapshot changed since it was opened', () => check(one('CHANGED')?.sub === 'snapshot v2 · changed since v1', `the snapshot changed since it was opened read ${shown(one('CHANGED'))}`));
    const gone = one('GONE');
    ofProjects('a snapshot no longer listed', () => check(gone?.note === GONE && !gone.listed, `a snapshot no longer listed showed ${shown(gone)}`));
    const closed = one('CLOSED');
    ofProjects('Close preview from the menu', () => check(closed?.pressed === canPressMenu && (!closed.pressed || closed.note === null), `Close preview from the menu showed ${shown(closed)}`));

    const data = one('DATA');
    ofProjects("Settings' project data", () => check(data?.host === '127.0.0.1:27853' && data.blocks.some((block) => block.name === DEV && shown(block.kinds) === shown(['Nothing asked'])), `Settings' project data read ${shown(data)}`));
    ofProjects('Clear data… asks, and Keep keeps', () => check(data?.asked === `Clear ${DEV}’s data on this device?` && data.kept, `Clear data… asked ${shown(data)}`));
    ofProjects('a project cleared leaves the list', () => check(one('CLEARED') && !one('CLEARED').blocks.includes(DEV), `a project cleared stayed listed: ${shown(one('CLEARED'))}`));

    const account = one('ACCOUNT');
    check(account?.unrevoked === "The token could not be revoked. Sign it out on your account's page, under Devices.", `a sign-out with the network off said ${account?.unrevoked}`);
    check(account?.words.title === `Delete ${MAIN}?` && account.words.says[0] === 'This deletes the account on crossbind cloud, with its tokens, sessions and snapshots.', `the deletion's sheet read ${shown(account?.words)}`);
    check(account?.offShort === true && account.onTyped === true, `the deletion's button was ${shown({ offShort: account?.offShort, onTyped: account?.onTyped })}`);
    check(account?.refused === 'Deleting your account needs the network.' && account.stays === MAIN, `the deletion with the network off left ${shown({ refused: account?.refused, stays: account?.stays })}`);
    check(account?.deleted === `${MAIN} is deleted, with its tokens, sessions and snapshots.` && account.gone.sessions === 0, `the deletion left ${shown({ deleted: account?.deleted, gone: account?.gone })}`);
    ofProjects('the projects of an account deleted', () => check(account?.blocks?.length > 0 && account.blocks.every((block) => block.side === 'account deleted'), `after the deletion the projects read ${shown(account?.blocks)}`));

    ofProjects("a link that hides Settings with the deletion's sheet up", () => check(account?.hidden?.openInHidden === 0 && account.hidden.took, `a link that hid Settings with its deletion's sheet up left ${shown(account?.hidden)}`));
    const away = one('AWAYLINK');
    ofProjects('a link handed to the app in the background', () => check(!isPhone || (away?.reads >= 1 && away.area === 'Projects' && away.note === NO_PREVIEW), `a link of no session handed to the app in the background showed ${shown(away)}`));

    const back = one('BACK');
    check(!isAndroid || (back?.page && back.sheet && back.under && back.step && back.inFront && typeof back.left === 'string' && back.left !== TEST_ID),
        `Back on Android left ${shown(back)}`);
    ofProjects('a link at a cold start', () => check(one('COLDLINK')?.title === `Open ${DEV}?`, `a link at a cold start opened ${shown(one('COLDLINK'))}`));
    const coldBack = one('COLDBACK');
    ofProjects("Back on the cold link's Open sheet", () => check(!isAndroid || (coldBack?.closed && coldBack.inFront), `Back on the cold link's Open sheet left ${shown(coldBack)}`));

    // The sweep of the app's own functions by a project's page, in the app's own build.
    let sweep = null;
    ofProjects("the sweep of the app's functions by a project's page", () => {
        const line = terminal.lines.find((each) => each.includes('PREVIEW sweep '));
        const answers = line ? JSON.parse(line.slice(line.indexOf('PREVIEW sweep ') + 'PREVIEW sweep '.length)) : null;
        check(answers, "the dev session's page swept nothing");
        sweep = sweepProblems(names, answers, isPhone);
        problems.push(...sweep.problems);
    });

    // Nothing the app printed holds a token, a session's key or a gate's token of the stand-in's.
    const held = secrets().filter((secret) => output.includes(secret));
    check(held.length === 0, `what the app printed holds ${held.length} of the stand-in's tokens and keys`);
    return { problems, sweep: sweep?.counted ?? null, notRun };
}

// What a build without Projects shows in their place (account.js's withoutProjects): three areas, Learn first; Settings,
// signed out and signed in, with no Project data and no preview protocol; a deletion the cloud answers signed out, and
// one asked signed out, in their own words; and each of Projects' functions refused as one the app does not have.
export function withoutProblems(without) {
    const problems = [];
    const check = (isHeld, problem) => {
        if (!isHeld) problems.push(problem);
    };
    const shown = (value) => JSON.stringify(value);
    check(shown(without?.areas) === shown(['Learn', 'Playground', 'Settings']), `a build without Projects has the areas ${shown(without?.areas)}`);
    for (const [state, settings] of [['signed out', without?.signedOut], ['signed in', without?.signedIn]]) {
        check(shown(settings?.labels) === shown(['Account', 'Language', 'About']), `Settings ${state} without Projects has the parts ${shown(settings?.labels)}`);
        check(/^Built with crossbind \S+$/.test(settings?.about ?? ''), `About ${state} without Projects reads ${shown(settings?.about)}`);
    }
    check(without?.deletion.answered === SIGN_IN_TO_DELETE, `a deletion the cloud answered signed out said ${shown(without?.deletion.answered)}`);
    check(without?.deletion.signedOut === SIGN_IN_TO_DELETE, `a deletion asked signed out said ${shown(without?.deletion.signedOut)}`);
    check(shown(Object.keys(without?.refused ?? {})) === shown(PROJECTS_FUNCTIONS), `Projects' functions called were ${shown(Object.keys(without?.refused ?? {}))}`);
    for (const name of PROJECTS_FUNCTIONS) {
        check(without?.refused[name] === `crossbind: an app has no function ${name}`, `${name}, called by the app's own page in a build without Projects, answered ${shown(without?.refused[name])}`);
    }
    return problems;
}
