// The questions a terminal is asked for what a store needs and the app lacks. Each answer is a setting of app({ … }), or of
// this machine.
import { PRIVACY_CATEGORIES } from '../crossbind.js';
import { xcodeTeams } from '../actions/xcodebuild.js';
import { readAppIcon } from '../utils/appIcon.js';
import { askForKey } from '@crossbind/extension-android-key/signing';
import { REASONS, REASONS_PAGE } from './reasons.js';

const TEAM_ID = /^[A-Z0-9]{10}$/;
// An id both stores take: dot-separated parts of letters and digits, each starting with a letter, as Apple's take no
// underscore and Google's no hyphen.
const APP_ID = /^[A-Za-z][A-Za-z0-9]*(\.[A-Za-z][A-Za-z0-9]*)+$/;

// need.why says in the store's own words, or the packager's, why one is asked.
export async function id({ platform, terminal, need, log }) {
    const term = platform === 'android' ? 'package name' : 'bundle id';
    log(`crossbind: ${need.why}.`);
    for (;;) {
        const given = (await terminal.ask(`The ${term}, as com.example.myapp: `)).trim();
        if (APP_ID.test(given)) return { options: { id: given } };
        log(`That is no ${term} both stores take, which is dot-separated parts of letters and digits, each starting with a letter.`);
    }
}

async function pickTeam({ terminal, log }, teams) {
    if (teams.length === 1) return await terminal.askYesNo(`Upload as team ${teams[0].id}, ${teams[0].name}, which Xcode is signed in to? [Y/n] `) ? teams[0].id : null;
    log('Xcode is signed in to these teams:');
    teams.forEach(({ id: one, name }, index) => log(`  ${index + 1}) ${one} ${name}`));
    for (;;) {
        const chosen = teams[Number((await terminal.ask(`Which one uploads, 1 to ${teams.length}? `)).trim()) - 1];
        if (chosen) return chosen.id;
    }
}
async function typedTeam({ terminal, log }) {
    log("crossbind: Xcode is signed in to no such team. Sign in to Xcode, under Settings › Accounts, or type the team's id.");
    for (;;) {
        const given = (await terminal.ask('Team id, or Enter once Xcode is signed in: ')).trim().toUpperCase();
        if (!given) return undefined;
        if (TEAM_ID.test(given)) return given;
        log('That is no team id, which is ten letters and digits.');
    }
}
// Who builds an app may be of another team than who wrote it, so a team stays on this machine.
export async function team(context) {
    let chosen;
    while (chosen === undefined) {
        const teams = xcodeTeams();
        chosen = teams.length > 0 ? await pickTeam(context, teams) : await typedTeam(context);
    }
    return chosen ? { settings: { XCODE_DEVELOPMENT_TEAM: chosen } } : {};
}

export async function icon({ project, terminal, need, log }) {
    log(`crossbind: ${need.why}.`);
    for (;;) {
        const given = (await terminal.ask("The icon's path from the project's folder, a square PNG, at best 1024 × 1024: ")).trim();
        try {
            readAppIcon({ app: { icon: given }, paths: { project: project.root } });
            return { options: { icon: given } };
        } catch (error) {
            log(error.message);
        }
    }
}

// The answer is a legal statement, so there is no default.
export async function encryption({ terminal, need, log }) {
    log(`crossbind: ${need.why}.`);
    for (;;) {
        const answer = (await terminal.ask('Does the app use only the encryption iOS provides, as HTTPS through iOS, or none at all? [y/n] ')).trim();
        if (/^[yn]/i.test(answer)) return { options: { encryption: /^n/i.test(answer) } };
        log('Answer y or n.');
    }
}

async function askReasons({ terminal, log }, reasons) {
    for (;;) {
        const picks = (await terminal.ask('Which apply, as 1 or 1,2? ')).split(',').map((pick) => pick.trim()).filter(Boolean);
        const chosen = picks.map((pick) => reasons[Number(pick) - 1]);
        if (chosen.length > 0 && chosen.every(Boolean)) return [...new Set(chosen)];
        log(`Name one or more of 1 to ${reasons.length}, separated by commas.`);
    }
}
// Apple's reasons for each category of API the app calls with none: need.found names them, as the store's own look at the app found.
export async function privacy(context, options) {
    const { need, log } = context;
    log(`crossbind: App Store Connect refuses an iOS app that calls required reason API without Apple's reasons for it (ITMS-91053), which app({ privacy }) gives; ${REASONS_PAGE} has the rules of each.`);
    const given = { ...options.privacy };
    for (const { category, symbols } of need.found) {
        const reasons = PRIVACY_CATEGORIES[category].reasons.filter((reason) => Object.hasOwn(REASONS, reason));
        log(`The app calls ${category} API (${symbols.join(', ')}). Apple's reasons for it:`);
        reasons.forEach((reason, index) => log(`  ${index + 1}) ${reason} ${REASONS[reason]}`));
        given[category] = await askReasons(context, reasons);
    }
    return { options: { privacy: given } };
}

export const isSigned = (context) => (context.platform === 'android' ? askForKey(context) : {});
