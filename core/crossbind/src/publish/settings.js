import crypto from 'node:crypto';
import fs from 'node:fs';
import os from 'node:os';
import upath from 'upath';
import { readSecret, storeSecret, deleteSecret } from '../utils/keychain.js';
import { defaultRunner, storedRunner } from '../run/runner.js';
import { systemConfigPath, writeSystemConfig } from '../utils/systemConfig.js';
import { stop, isInside, prompt } from './terminal.js';

const FIELDS = ['help', 'default', 'isFile', 'isSecret', 'env'];
const OWN = { RUNNER: { help: 'Where commands run.', default: defaultRunner } };
const home = () => upath.dirname(systemConfigPath());
const shownConfig = '~/.crossbind/config.json';
const sameAs = (one, other) => FIELDS.filter((field) => field !== 'help').every((field) => JSON.stringify(one[field]) === JSON.stringify(other[field]) && `${one[field]}` === `${other[field]}`);

// Secret files and passwords never go into config.json. On Windows DPAPI uses an absolute file per account.
function account(key) {
    if (Array.isArray(key)) return key;
    const id = crypto.createHash('sha256').update(key).digest('hex');
    return [process.platform === 'win32' ? home() + '/' + id : key, { service: 'crossbind settings' }];
}
const system = {
    get: key => readSecret(...account(key)),
    set(key, value) {
        fs.mkdirSync(home(), { recursive: true });
        const [id, options] = account(key);
        return storeSecret(id, value, options);
    },
    delete: key => deleteSecret(...account(key)),
};

// Scope transient passwords to this command. Read settings lazily so unrelated builds never prompt the keychain.
export function machine(extensions, { keychain = system, envVars = process.env, typed = new Set(), terminal = prompt(typed) } = {}) {
    function declarations() {
        const all = new Map(Object.entries(OWN).map(([name, one]) => [name, { by: ['crossbind'], one }]));
        for (const { name: by, settings = {} } of extensions) {
            for (const [name, one] of Object.entries(settings ?? {})) {
                if (!one || typeof one !== 'object' || (one.isFile && one.isSecret) || (one.env && !Array.isArray(one.env))) stop(by + ' has an invalid setting ' + name + '.');
                const unknown = Object.keys(one).find((field) => !FIELDS.includes(field));
                if (unknown) stop(`${by}'s setting ${name} has ${unknown}, which is none of ${FIELDS.join(', ')}.`);
                if (!one.help) stop(`${by}'s setting ${name} says nowhere what it is: ${name}: { help: '…' }.`);
                if (!/^[A-Z][A-Z0-9_]*$/.test(name)) stop(`${by}'s setting ${name} is written as ACME_TOKEN is: its environment variable is CROSSBIND_ and that name.`);
                const other = all.get(name);
                if (other && !sameAs(other.one, one)) stop(`${other.by[0]} and ${by} both read the setting ${name}, and say different things of it.`);
                all.set(name, { by: [...other?.by ?? [], by], one: other?.one ?? one });
            }
        }
        return all;
    }
    const declared = declarations();
    const scoped = new Map();
    const locations = Object.assign({}, ...extensions.map(item => item.runner?.accounts));
    const oneOf = (name) => declared.get(name)?.one ?? stop(`no extension of this project has a setting ${name}: the one that reads it says what it is, as settings: { ${name}: { help: '…' } }.`);

    const kept = () => fs.existsSync(systemConfigPath()) ? JSON.parse(fs.readFileSync(systemConfigPath(), 'utf8')) : {};
    // A secret this machine has no keychain for holds for this run.
    const forThisRun = new Map();
    // An absent password also costs a system call. Resolve each account once per command.
    const lookedUp = new Map();
    function password(account) {
        if (!lookedUp.has(account)) lookedUp.set(account, keychain.get(account));
        return lookedUp.get(account);
    }

    // A file's own content in place of its path, as a CI's secrets give it: PEM and JSON as they are, anything else in base64.
    const TEXT = /^\s*(-----BEGIN |\{)/;
    const BASE64 = /^[A-Za-z0-9+/=\s]{100,}$/;
    const isText = (value) => TEXT.test(value) || BASE64.test(value);
    const fileAt = (value, from = process.cwd()) => {
        const file = upath.resolve(from, `${value}`.replace(/^~(?=\/)/, os.homedir()));
        // A key's own text is too long for a path, which stat stops for, and says it whole.
        return fs.existsSync(file) && fs.statSync(file).isFile() ? file : null;
    };
    let secrets = null;
    // What is neither is not repeated: it may be a key in a shape nobody here knows.
    function fileOf(name, from, value) {
        const file = isText(value) ? null : fileAt(value);
        if (file) return file;
        if (from === shownConfig) stop(`${from} has ${name}, and it names no file that is there: crossbind config set ${name} takes the path of one.`);
        if (!isText(value)) stop(`${from} names no file from ${process.cwd()}, and is no file's own text.`);
        if (!secrets) {
            secrets = fs.mkdtempSync(upath.join(os.tmpdir(), 'crossbind-secrets-'));
            process.once('exit', () => fs.rmSync(secrets, { recursive: true, force: true }));
        }
        fs.writeFileSync(`${secrets}/${name}`, TEXT.test(value) ? `${value.trim()}\n` : Buffer.from(value.replace(/\s/g, ''), 'base64'), { mode: 0o600 });
        return `${secrets}/${name}`;
    }

    // The setting of the file a key's secret opens.
    const fileOfKey = (name) => extensions.flatMap(({ keys = {} }) => Object.values(keys)).find(({ settings: own = [] }) => own.includes(name))?.settings.find((one) => oneOf(one).isFile);
    // A key's secret is kept with the file it opens, as another keystore's password is not this one's: so for a file that is not here, or
    // that the environment gives as its text, the keychain has none.
    function accountOf(name, places = {}) {
        if (Object.hasOwn(locations, name)) {
            const account = locations[name](key => found(key).value);
            if (!account) return null;
            // Keep the identity stable for the keychain and this command's password cache.
            const id = JSON.stringify(account);
            if (!scoped.has(id)) scoped.set(id, account);
            return scoped.get(id);
        }
        const opens = fileOfKey(name);
        if (!opens) return name;
        const file = places[opens] ?? fileAt(found(opens).value ?? '');
        return file && `${name} ${file}`;
    }
    const THIS_RUN = 'this run alone';

    // Where a setting is set here, and what to. What it gives goes to who reads the setting. Who shows one asks shownOf.
    function found(name) {
        const { isSecret, env = [], default: usual } = oneOf(name);
        const variable = [`CROSSBIND_${name}`, ...env].find((one) => envVars[one]);
        if (variable) return { from: variable, value: envVars[variable] };
        const account = isSecret ? accountOf(name) : null;
        if (isSecret && forThisRun.has(account ?? name)) return { from: THIS_RUN, value: forThisRun.get(account ?? name) };
        const saved = isSecret ? account && password(account) : kept()[name];
        const value = name === 'RUNNER' ? storedRunner(saved) : saved;
        if (value !== undefined && value !== null && value !== '') return { from: isSecret ? 'this machine\'s keychain' : shownConfig, value };
        return { from: null, value: typeof usual === 'function' ? usual() : usual };
    }
    const placeOf = (name) => found(name).from;
    // What anyone may see of a setting: a path that leads to a file, and of a secret or a file's own text only that it is there.
    function shownOf(name) {
        const { isSecret, isFile } = oneOf(name);
        const { from, value } = found(name);
        if (value === undefined || value === null) return null;
        if (isSecret) return from ? `there, in ${from}` : 'there, though nothing sets it';
        const shown = !isFile || (!isText(value) && fileAt(value)) ? value : (isText(value) ? "a file's own text" : 'no file that is there');
        return from ? `${shown}, in ${from}` : `${shown} where nothing sets it`;
    }
    function valueOf(name) {
        const { isFile } = oneOf(name);
        const { from, value } = found(name);
        if (value === undefined || value === null) return undefined;
        return isFile ? fileOf(name, from, `${value}`) : value;
    }

    // What a step reads is noted, as its files go by it, and each image it names.
    const settings = new Proxy({}, {
        get(target, name) {
            if (typeof name === 'symbol' || name === 'then' || name === 'toJSON') return undefined;
            return valueOf(name);
        },
        set: (target, name) => stop(`settings.${name} is read here. saveSettings({ ${name}: … }) keeps it.`),
    });
    function placeFor(name, file) {
        const bytes = fs.readFileSync(file);
        for (let at = 1; ; at += 1) {
            const place = `${home()}/files/${name}${at > 1 ? `-${at}` : ''}${upath.extname(file)}`;
            if (!fs.existsSync(place) || fs.readFileSync(place).equals(bytes)) return place;
        }
    }
    // The key whose settings this one is among. What opens a key is had once: no one types it again or signs in for it.
    const keyOf = (name) => extensions.flatMap(({ keys = {} }) => Object.entries(keys)).find(([, { settings: own = [] }]) => own.includes(name))?.[0];
    const inEnvironment = (name, value) => [`CROSSBIND_${name}`, ...oneOf(name).env ?? []].some((one) => envVars[one] === value);
    // Where a file a setting names is kept: one a step made in crossbind's own folder, any other where it is.
    function fileToKeep(name, given, madeIn) {
        if (isText(given)) stop(`${name} takes the path of a file, not a key's own text, which crossbind keeps in no file: set the path, or give the text as CROSSBIND_${name}.`);
        const file = fileAt(given, madeIn ?? undefined) ?? stop(`${name} names ${given}, which is no file.`);
        const isMade = madeIn && isInside(madeIn, file);
        return { file, place: isMade ? placeFor(name, file) : file };
    }

    // Keeps settings: a secret in the keychain, a file's path and any other in the config file, and gives the names of the secrets that no
    // keychain took, which hold for this run. One that crossbind made and nobody has seen is shown once then, on the terminal alone. With
    // nobody there nothing is kept, as it would be lost with the run.
    async function saveSettings(values, { madeIn = null } = {}) {
        const all = Object.entries(values);
        if (!all.length) return [];
        for (const [name, value] of all) if (typeof value !== 'string' || /[\r\n]/.test(value)) stop(name + ' needs a single line.');
        const files = Object.fromEntries(all.filter(([name]) => oneOf(name).isFile).map(([name, given]) => [name, fileToKeep(name, given, madeIn)]));
        const places = Object.fromEntries(Object.entries(files).map(([name, { place }]) => [name, place]));
        const ofSecrets = all.filter(([name]) => oneOf(name).isSecret);
        const accounts = Object.fromEntries(ofSecrets.map(([name]) => [name, accountOf(name, places)]));
        const previous = new Map(ofSecrets.map(([name]) => [name, accounts[name] && password(accounts[name])]));
        const missed = ofSecrets.filter(([name, value]) => !(accounts[name] && keychain.set(accounts[name], value)));
        for (const account of Object.values(accounts)) lookedUp.delete(account);
        const isNew = ([name, value]) => !typed.has(value) && !inEnvironment(name, value);
        const unseen = missed.filter(isNew);
        const key = keyOf(all[0][0]);
        if (unseen.length && !terminal) {
            for (const [name] of ofSecrets.filter((one) => !missed.includes(one))) {
                if (previous.get(name)) keychain.set(accounts[name], previous.get(name));
                else keychain.delete(accounts[name]);
            }
            stop(`no keychain here keeps ${unseen.map(([name]) => name).join(' and ')}, and nobody is at a terminal to be shown it${key ? `, so the key ${key} was not kept: make it on a terminal, and crossbind key gives it to a machine without one` : `: give it as ${unseen.map(([name]) => `CROSSBIND_${name}`).join(' and ')}`}.`);
        }
        if (unseen.length) await terminal.ask(`crossbind: no keychain here keeps this. Keep it yourself: it is shown this once${key ? `, and the key ${key} is lost without it` : ''}.\n${unseen.map(([name, value]) => `    CROSSBIND_${name}=${value}\n`).join('')}Press Enter once you have kept it. `);
        missed.forEach(([name, value]) => forThisRun.set(accounts[name] ?? name, value));
        Object.values(files).filter(({ file, place }) => file !== place).forEach(({ file, place }) => {
            fs.mkdirSync(upath.dirname(place), { recursive: true, mode: 0o700 });
            if (!fs.existsSync(place)) fs.copyFileSync(file, place, fs.constants.COPYFILE_EXCL);
            fs.chmodSync(place, 0o600);
        });
        const plain = all.filter(([name]) => !oneOf(name).isSecret).map(([name, value]) => [name, places[name] ?? value]);
        if (plain.length) writeSystemConfig({ ...kept(), ...Object.fromEntries(plain) });
        const isHereAlone = ([name]) => oneOf(name).isSecret || files[name]?.file !== files[name]?.place;
        if (key && all.some((one) => isNew(one) && !missed.includes(one) && isHereAlone(one))) {
            console.log(`crossbind: ${missed.length ? 'the rest of ' : ''}the key ${key} is on this machine alone: crossbind key export ${key} prints it, for where you keep passwords and for a CI.`);
        }
        return missed.filter((one) => !unseen.includes(one) && !inEnvironment(...one)).map(([name]) => name);
    }
    // Says whether it was set, and where the file is that a setting named, which stays.
    function deleteSetting(name) {
        const { isSecret, isFile } = oneOf(name);
        if (isSecret) {
            const account = accountOf(name);
            lookedUp.delete(account);
            forThisRun.delete(account ?? name);
            return { wasSet: Boolean(account) && keychain.delete(account) };
        }
        const { [name]: gone, ...others } = kept();
        if (gone !== undefined) writeSystemConfig(others);
        return { wasSet: gone !== undefined, file: isFile && gone !== undefined ? fileAt(gone) : null };
    }

    function signature(extension) {
        const names = Object.keys(extension.settings ?? {});
        if (!names.length) return [];
        const salt = home() + '/salt';
        fs.mkdirSync(home(), { recursive: true });
        if (!fs.existsSync(salt)) {
            try { fs.writeFileSync(salt, crypto.randomBytes(32), { mode: 0o600, flag: 'wx' }); }
            catch (error) { if (error.code !== 'EEXIST') throw error; }
        }
        const key = fs.readFileSync(salt);
        return names.map(name => {
            const value = settings[name];
            if (value == null) return [name, null];
            const data = oneOf(name).isFile ? fs.readFileSync(value) : String(value);
            return [name, crypto.createHmac('sha256', key).update(data).digest('hex')];
        });
    }
    return { signature, settings, terminal, declared, fileOfKey, placeOf, shownOf, saveSettings, deleteSetting };
}
