import crypto from 'node:crypto';
import { codesIn, errorsIn, saidIn } from './storeErrors.js';

export const DASHBOARD = 'https://dashboard.snapcraft.io';
const LOGIN = 'https://login.ubuntu.com';
export const CREDENTIALS = 'SNAP_STORE_CREDENTIALS';
export const CREDENTIALS_VARIABLE = 'CROSSBIND_SNAP_STORE_CREDENTIALS';
const PERMISSIONS = ['package_access', 'package_push', 'package_release', 'package_update'];
const SIGNED = /^002fsignature $/;
const TAKES = 'crossbind: the Snap Store takes uploads from the Ubuntu One account the snap\'s name is registered with. Its password goes to login.ubuntu.com alone, and crossbind keeps the sign-in that gives, which lasts a year.';

const encoded = (bytes) => bytes.toString('base64url');
const hmac = (data) => crypto.createHmac('sha256', Buffer.alloc(32)).update(data).digest();

// The packets of a macaroon: four hex digits of its length, its key, a space, its value and a line end each.
function packetsOf(macaroon) {
    const bytes = Buffer.from(macaroon, 'base64');
    const packets = [];
    for (let at = 0; at < bytes.length;) {
        const length = parseInt(bytes.toString('latin1', at, at + 4), 16);
        if (!(length > 5)) throw new Error('crossbind: the Snap Store gave a sign-in crossbind cannot read.');
        const packet = bytes.subarray(at + 4, at + length - 1);
        const space = packet.indexOf(' ');
        packets.push({ key: packet.toString('latin1', 0, space), value: packet.subarray(space + 1) });
        at += length;
    }
    return packets;
}

function signatureOf(bytes) {
    if (!SIGNED.test(bytes.toString('latin1', bytes.length - 47, bytes.length - 33))) throw new Error('crossbind: the Snap Store\'s sign-in is cut short: sign in again.');
    return bytes.subarray(-33, -1);
}

// The header a request is signed with: the Store's own token, and Ubuntu One's bound to it.
export function authorizationOf({ root, discharge }) {
    const given = Buffer.from(discharge, 'base64');
    const bound = hmac(Buffer.concat([hmac(signatureOf(Buffer.from(root, 'base64'))), hmac(signatureOf(given))]));
    return `Macaroon root=${root}, discharge=${encoded(Buffer.concat([given.subarray(0, -33), bound, given.subarray(-1)]))}`;
}

// The sign-in as `snapcraft export-login` gives it, which the setting and the keychain hold; null without one.
export function credentialsOf(value) {
    if (!value) return null;
    try {
        const { t: type, v: { r: root, d: discharge } } = JSON.parse(Buffer.from(value, 'base64').toString());
        if (type === 'u1-macaroon' && root && discharge) return { root, discharge };
    } catch {
        // Said below, without the value.
    }
    throw new Error(`crossbind: ${CREDENTIALS_VARIABLE} holds no Ubuntu One sign-in, which snapcraft export-login gives.`);
}
const exported = ({ root, discharge }) => Buffer.from(JSON.stringify({ t: 'u1-macaroon', v: { r: root, d: discharge } })).toString('base64');

async function asked(url, body) {
    const response = await fetch(url, {
        method: 'POST', headers: { accept: 'application/json', 'content-type': 'application/json' }, body: JSON.stringify(body),
    }).catch((error) => {
        throw new Error(`crossbind: ${new URL(url).host} was out of reach: ${error.cause?.message ?? error.message}`, { cause: error });
    });
    return { isOk: response.ok, status: response.status, answer: await response.json().catch(() => ({})) };
}

// Ubuntu One's token once more, as each is good for a while alone.
export async function refreshed({ root, discharge }) {
    const { isOk, status, answer } = await asked(`${LOGIN}/api/v2/tokens/refresh`, { discharge_macaroon: discharge });
    if (!isOk) throw new Error(`crossbind: Ubuntu One takes this sign-in no more (${saidIn(errorsIn(answer)) || status}): run crossbind config delete ${CREDENTIALS} and upload on a terminal to sign in again, or set ${CREDENTIALS_VARIABLE} anew.`);
    return { root, discharge: answer.discharge_macaroon };
}

async function signInOnce({ ask, askHidden }) {
    const { isOk, status, answer: { macaroon: root } } = await asked(`${DASHBOARD}/dev/api/acl/`, { permissions: PERMISSIONS, description: 'crossbind' });
    if (!isOk || !root) throw new Error(`crossbind: the Snap Store began no sign-in, with ${status}.`);
    const packets = packetsOf(root);
    const at = packets.findIndex(({ key, value }) => key === 'cl' && value.toString() === new URL(LOGIN).host);
    const caveat = packets.slice(0, Math.max(at, 0)).findLast(({ key }) => key === 'cid');
    if (!caveat) throw new Error('crossbind: the Snap Store named no Ubuntu One sign-in.');
    const given = { email: (await ask('Ubuntu One e-mail: ')).trim(), password: await askHidden('Password: '), caveat_id: caveat.value.toString() };
    const discharge = (body) => asked(`${LOGIN}/api/v2/tokens/discharge`, body);
    let told = await discharge(given);
    if (codesIn(told.answer).includes('twofactor-required')) {
        told = await discharge({ ...given, otp: (await ask('Code of your authentication device: ')).trim() });
    }
    if (told.isOk) return { root, discharge: told.answer.discharge_macaroon };
    return { refusal: saidIn(errorsIn(told.answer)) || told.status };
}

// Signs in on a terminal once the user says yes, as the setting holds it; null once they say no.
export async function signIn(terminal, log) {
    log(TAKES);
    let question = 'Sign in now? [Y/n] ';
    while (await terminal.askYesNo(question)) {
        const { refusal, ...credentials } = await signInOnce(terminal);
        if (!refusal) return exported(credentials);
        log(`crossbind: Ubuntu One took no sign-in: ${refusal}`);
        question = 'Try again? [Y/n] ';
    }
    return null;
}
