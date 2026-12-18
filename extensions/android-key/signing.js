// The settings an Android app is signed with, and how such a key is made and opened.
import path from 'node:path';
import { PASSWORD_RULES, makePassword, passwordProblem } from './password.js';

export const SETTINGS = {
    ANDROID_KEYSTORE: { help: 'the keystore of the key that signs an Android app for a store', isFile: true },
    ANDROID_KEY_ALIAS: { help: 'the key\'s name in it', default: 'upload' },
    ANDROID_KEYSTORE_PASSWORD: { help: 'its password', isSecret: true },
    ANDROID_KEY_PASSWORD: { help: 'the key\'s own password, where it has one', isSecret: true },
};
export const KEY = ['ANDROID_KEYSTORE', 'ANDROID_KEY_ALIAS', 'ANDROID_KEYSTORE_PASSWORD', 'ANDROID_KEY_PASSWORD'];
const IMAGE = 'android-app';
const NAME = 'CN=Android upload key';
// Google Play wants a key valid past 2033; 10,000 days is 27 years.
const VALIDITY_DAYS = 10000;
const PASSWORD = 'CROSSBIND_ANDROID_KEYSTORE_PASSWORD';
const listed = (names) => names.map((name) => `CROSSBIND_${name}`).join(' and ');

// The key a release is signed with, or null for none: its file, its name in it, and the names of its passwords.
export function releaseKey(settings) {
    const { ANDROID_KEYSTORE: keystore, ANDROID_KEYSTORE_PASSWORD: password } = settings;
    if (keystore && !password) return { keystore, isOpen: false };
    if (!keystore && password) throw new Error(`crossbind: ${listed(['ANDROID_KEYSTORE_PASSWORD'])} is set without ${listed(['ANDROID_KEYSTORE'])}, the keystore of the upload key.`);
    return keystore ? { keystore, isOpen: true } : null;
}

// Null without a key. Else what a run needs for it: its file by its path, all else in the environment alone, under the names
// Gradle's script reads.
export function androidSigner(settings) {
    if (!releaseKey(settings)?.isOpen) return null;
    const { ANDROID_KEYSTORE: keystore } = settings;
    const others = KEY.filter((name) => name !== 'ANDROID_KEYSTORE').map((name) => [`CROSSBIND_${name}`, settings[name]]);
    return { env: { CROSSBIND_ANDROID_KEYSTORE: keystore }, mounts: [{ host: keystore, isReadOnly: true }], secrets: Object.fromEntries(others.filter(([, value]) => value)) };
}

// keytool in the image an Android app is built in, with no network, and the password in the environment alone.
const keytool = (run, work, command, args, password, mounts = []) => run(['keytool', command, ...args, '-storepass:env', PASSWORD], { image: IMAGE, architecture: 'linux/amd64', in: work, mounts, secrets: { [PASSWORD]: password }, hasNetwork: false, isRead: true });

async function typed({ terminal, log }) {
    log(`The upload key's password needs:\n${PASSWORD_RULES.map((rule) => `  - ${rule}`).join('\n')}`);
    for (;;) {
        const password = await terminal.askHidden('Password: ');
        const problem = passwordProblem(password);
        if (problem) log(`That one will not do: ${problem}.`);
        else if (await terminal.askHidden('Again: ') === password) return password;
        else log('The two did not match.');
    }
}

// crossbind key create android
export async function createKey({ terminal, settings, run, work, log }) {
    const given = settings.ANDROID_KEYSTORE_PASSWORD;
    const problem = given && passwordProblem(given);
    if (problem) throw new Error(`crossbind: ${PASSWORD} cannot lock an upload key: ${problem}.`);
    if (!given && !terminal) throw new Error(`crossbind: an upload key needs a password: run this on a terminal, which asks for one, or set ${PASSWORD}.`);
    const choice = given ? null : await terminal.ask("The upload key's password:\n  1) make a strong one for me (recommended)\n  2) I will type my own\nChoose 1 or 2 [1]: ");
    const password = given ?? (choice.trim() === '2' ? await typed({ terminal, log }) : makePassword());
    keytool(run, work, '-genkeypair', ['-keystore', 'upload.p12', '-storetype', 'PKCS12', '-alias', SETTINGS.ANDROID_KEY_ALIAS.default, '-keyalg', 'RSA', '-keysize', '2048', '-validity', `${VALIDITY_DAYS}`, '-dname', NAME], password);
    return { settings: { ANDROID_KEYSTORE: `${work}/upload.p12`, ANDROID_KEYSTORE_PASSWORD: password } };
}

// crossbind key import android my.jks: a keystore tells the names of its keys itself.
const ALIAS = /^(.+), \w+ \d+, \d+, PrivateKeyEntry/gm;
export async function importKey({ file, terminal, settings, run, work, log }) {
    const password = settings.ANDROID_KEYSTORE_PASSWORD ?? await terminal?.askHidden(`Password of ${file}: `);
    if (!password) throw new Error(`crossbind: ${file} needs its password: run this on a terminal, which asks for it, or set ${PASSWORD}.`);
    const names = [...keytool(run, work, '-list', ['-keystore', file], password, [{ host: path.resolve(file), isReadOnly: true }]).matchAll(ALIAS)].map(([, name]) => name);
    if (!names.length) throw new Error(`crossbind: ${file} holds no key that signs.`);
    let alias = names.length === 1 ? names[0] : names.find((name) => name === settings.ANDROID_KEY_ALIAS);
    if (!alias && !terminal) throw new Error(`crossbind: ${file} holds the keys ${names.join(', ')}: set CROSSBIND_ANDROID_KEY_ALIAS to the one that signs.`);
    while (!names.includes(alias)) {
        log(`${file} holds the keys ${names.join(', ')}.`);
        alias = (await terminal.ask('Which one signs? ')).trim();
    }
    return { settings: { ANDROID_KEYSTORE: path.resolve(file), ANDROID_KEY_ALIAS: alias, ANDROID_KEYSTORE_PASSWORD: password } };
}

// What an app does where a store needs it signed and it is not: a password that is missing is asked for, a key made.
export async function askForKey(context) {
    const { terminal, settings } = context;
    const key = releaseKey(settings);
    if (key) return { settings: { ANDROID_KEYSTORE_PASSWORD: await terminal.askHidden(`Password of this machine's upload key, ${key.keystore}: `) } };
    if (!await terminal.askYesNo('This machine has no upload key, which signs what goes to a store. Make one now? [Y/n] ')) return {};
    return createKey(context);
}
