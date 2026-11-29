import { COMPILE_OFF } from '../src/parts.js';
import { sweepProblems } from './stand-in.mjs';
import { TEST_ID } from './test-build.mjs';

// What the flow's part of the account, Projects and Settings reported (e2e/account.js), each held to its rule: the
// page's own words where the drawing has them, the extension's words where it gives them, as it gives them.

const MAIN = 'made-up-e2e';
const DEV = 'crossbind-e2e-app-preview';
const SIGNED_OUT = 'Sign in to open your projects on this device.';
const EMPTY = 'No preview is running. Run crossbind app preview in your project.';
const NO_LIST = "Projects needs the network to read your account's list.";
const GONE = "This snapshot is no longer on your account's list.";
const NO_PREVIEW = 'This link opens no preview.';
const SIGN_IN_TO_COMPILE = 'Sign in to compile your own C++ and Rust. The samples run as they are.';

export function accountProblems({
    one, terminal, names, secrets, output, isPhone, isAndroid, canPressMenu,
}) {
    const problems = [];
    const check = (isHeld, problem) => {
        if (!isHeld) problems.push(problem);
    };
    const shown = (value) => JSON.stringify(value);

    const out = one('SIGNEDOUT');
    check(out?.projects.hint === SIGNED_OUT && out.projects.signIn && out.projects.side === null, `Projects signed out showed ${shown(out?.projects)}`);
    // The projects this device opened before stay listed signed out, as their data stays on the device.
    check(out?.settings.row === 'Not signed in' && out.settings.labels[0] === 'Account' && out.settings.labels.at(-1) === 'About', `Settings signed out showed ${shown(out?.settings)}`);
    check(out?.bench.runOff === true && out.bench.why === COMPILE_OFF.playground && out.bench.signIn, `a C++ edit signed out left the bench ${shown(out?.bench)}`);

    const signIn = one('SIGNIN');
    const wrong = signIn?.wrong;
    check(wrong?.code === 'NPCC-CNQN' && wrong.words === 'Enter this code on the page that opens. It works for 10 minutes.', `the sign-in's code read ${shown(wrong)}`);
    check(wrong?.asked === 'Type the number the page shows. One try.' && wrong.refused === 'That was not the number the page showed. Start again.', `a wrong number read ${shown(wrong)}`);
    check(signIn?.cancelled.later === 0 && signIn.cancelled.polls <= 1 && signIn.cancelled.hint === SIGNED_OUT, `Cancel left the sign-in polling, or the page signed in: ${shown(signIn?.cancelled)}`);
    check(signIn?.over.warn === null && signIn.over.sheets === 1, `a sign-in started over another showed ${shown(signIn?.over)}`);
    const empty = signIn?.empty;
    check(empty?.hint === EMPTY && empty.side === 'empty-e2e' && empty.refresh && empty.settings === 'empty-e2e', `the empty account showed ${shown(empty)}`);
    check(signIn?.signedOut === 'Not signed in', `Sign out left Settings ${signIn?.signedOut}`);

    const waited = one('LINKWAITED');
    check(waited?.waiting.signIn && !waited.waiting.sheet, `a link signed out did not wait for the sign-in: ${shown(waited?.waiting)}`);
    check(waited?.hidden.openInHidden === 0 && waited.hidden.took, `a sign-in made from Settings with a link waiting left ${shown(waited?.hidden)}`);
    const opened = one('LINKOPENED');
    check(opened?.lines.title === `Open ${DEV}?` && shown(opened.lines.terms) === shown(['Runs as', 'From']) && opened.lines.lines[0] === MAIN
        && /^\S+:\d+, this network$/.test(opened.lines.lines[1]) && !opened.lines.remove, `the dev session's Open sheet read ${shown(opened?.lines)}`);

    const listed = one('LIST');
    const row = (name) => listed?.rows.find((each) => each.name === name);
    check(listed?.side === MAIN && /^\S+:\d+$/.test(row(DEV)?.sub ?? '') && row('e2e snapshot')?.sub === 'snapshot v1', `the list read ${shown(listed)}`);
    const read = one('LISTREAD');
    check(read?.quiet === 1 + read?.actives && read.refreshed === 1,
        `with Projects showing for a minute the list was read ${read?.quiet} times, the app brought to the front ${read?.actives} times in it, and ${read?.refreshed} at Refresh`);
    check(read?.failure === NO_LIST, `a list that could not be read showed ${read?.failure}`);

    const failures = one('FAILURES');
    const words = failures?.words ?? {};
    check(/runs as other-e2e, and this app is signed in as made-up-e2e: sign in to the same account on both\.$/.test(words.other?.words ?? '') && words.other.title === 'e2e other account', `another account's source read ${shown(words.other)}`);
    check(words.older?.words === "this project's crossbind is older than this app takes (protocol 0, from 1): update crossbind in the project: pnpm up crossbind", `an older protocol read ${shown(words.older)}`);
    check(words.newer?.words === "this project's crossbind is newer than this app (protocol 2, up to 1): update the crossbind app", `a newer protocol read ${shown(words.newer)}`);
    check(/ is no crossbind preview: run crossbind app preview in the project$/.test(words.none?.words ?? ''), `a source that is no preview read ${shown(words.none)}`);
    check(words.unlisted?.words === `This preview is not on ${MAIN}'s list. It ended, or it runs as another account: sign in to the same account here and in crossbind app preview.` && words.unlisted.title === null,
        `a link to a session off the list read ${shown(words.unlisted)}`);
    check(words.noSession === NO_PREVIEW, `a link that names no session read ${words.noSession}`);
    check(failures?.second.title === 'Open e2e plain project?' && failures.second.sheets === 1, `a second tap while a check went read ${shown(failures?.second)}`);
    const asked = failures?.asked ?? {};
    for (const key of ['plain', 'other', 'older', 'none']) check(shown(asked[key]) === shown(['/__crossbind/session']), `${key}'s source was asked ${shown(asked[key])}, not its check alone`);
    check(shown(asked.newer) === '[]', `a session of a newer protocol's source was asked ${shown(asked.newer)}`);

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
    check(packages?.lines.sqlite3 === "import { sqlite3_libversion } from '@crossbind/port-sqlite3/sqlite3.h';" && packages.lines.zlib === '#include <zlib.h>', `the packages' lines read ${shown(packages?.lines)}`);
    check(packages?.tabs.includes('crossbind.config.js') && packages.main === packages.lines.sqlite3 && packages.removed, `the packages added showed ${shown(packages)}`);
    check(packages?.full.hint === 'A project uses 8 packages at most.' && packages.full.addOff === true, `eight packages showed ${shown(packages?.full)}`);

    const snapshot = one('SNAPSHOTSHEET');
    check(snapshot?.lines.title === 'Open e2e snapshot?' && snapshot.lines.lines[0] === MAIN && snapshot.lines.lines[1] === 'snapshot v1' && snapshot.lines.remove, `the snapshot's Open sheet read ${shown(snapshot?.lines)}`);
    check(snapshot?.asked === 'Remove e2e snapshot’s snapshot from crossbind cloud?' && snapshot.kept, `the snapshot's removal asked ${shown(snapshot)}`);
    check(one('CHANGED')?.sub === 'snapshot v2 · changed since v1', `the snapshot changed since it was opened read ${shown(one('CHANGED'))}`);
    const gone = one('GONE');
    check(gone?.note === GONE && !gone.listed, `a snapshot no longer listed showed ${shown(gone)}`);
    const closed = one('CLOSED');
    check(closed?.pressed === canPressMenu && (!closed.pressed || closed.note === null), `Close preview from the menu showed ${shown(closed)}`);

    const data = one('DATA');
    check(data?.host === '127.0.0.1:27853' && data.blocks.some((block) => block.name === DEV && shown(block.kinds) === shown(['Nothing asked'])), `Settings' project data read ${shown(data)}`);
    check(data?.asked === `Clear ${DEV}’s data on this device?` && data.kept, `Clear data… asked ${shown(data)}`);
    check(one('CLEARED') && !one('CLEARED').blocks.includes(DEV), `a project cleared stayed listed: ${shown(one('CLEARED'))}`);

    const account = one('ACCOUNT');
    check(account?.unrevoked === "The token could not be revoked. Sign it out on your account's page, under Devices.", `a sign-out with the network off said ${account?.unrevoked}`);
    check(account?.words.title === `Delete ${MAIN}?` && account.words.says[0] === 'This deletes the account on crossbind cloud, with its tokens, sessions and snapshots.', `the deletion's sheet read ${shown(account?.words)}`);
    check(account?.offShort === true && account.onTyped === true, `the deletion's button was ${shown({ offShort: account?.offShort, onTyped: account?.onTyped })}`);
    check(account?.refused === 'Deleting your account needs the network.' && account.stays === MAIN, `the deletion with the network off left ${shown({ refused: account?.refused, stays: account?.stays })}`);
    check(account?.deleted === `${MAIN} is deleted, with its tokens, sessions and snapshots.` && account.gone.sessions === 0, `the deletion left ${shown({ deleted: account?.deleted, gone: account?.gone })}`);
    check(account?.blocks.length > 0 && account.blocks.every((block) => block.side === 'account deleted'), `after the deletion the projects read ${shown(account?.blocks)}`);

    check(account?.hidden.openInHidden === 0 && account.hidden.took, `a link that hid Settings with its deletion's sheet up left ${shown(account?.hidden)}`);
    const away = one('AWAYLINK');
    check(!isPhone || (away?.reads >= 1 && away.area === 'Projects' && away.note === NO_PREVIEW), `a link of no session handed to the app in the background showed ${shown(away)}`);

    const back = one('BACK');
    check(!isAndroid || (back?.page && back.sheet && typeof back.left === 'string' && back.left !== TEST_ID), `Back on Android left ${shown(back)}`);
    check(one('COLDLINK')?.title === `Open ${DEV}?`, `a link at a cold start opened ${shown(one('COLDLINK'))}`);

    // The sweep of the app's own functions by a project's page, in the app's own build.
    const line = terminal.lines.find((each) => each.includes('PREVIEW sweep '));
    const answers = line ? JSON.parse(line.slice(line.indexOf('PREVIEW sweep ') + 'PREVIEW sweep '.length)) : null;
    check(answers, "the dev session's page swept nothing");
    const sweep = sweepProblems(names, answers, isPhone);
    problems.push(...sweep.problems);

    // Nothing the app printed holds a token, a session's key or a gate's token of the stand-in's.
    const held = secrets().filter((secret) => output.includes(secret));
    check(held.length === 0, `what the app printed holds ${held.length} of the stand-in's tokens and keys`);
    return { problems, sweep: sweep.counted };
}
