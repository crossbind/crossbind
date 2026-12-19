import fs from 'node:fs';
import upath from 'upath';
import { inWords } from './packagers.js';
import { stop } from './terminal.js';
import { workAt, services, keep } from './services.js';

const ACTIONS = ['create', 'import', 'export'];
const FIELDS = ['help', 'settings', 'create', 'import'];

export async function manageKey(config, extensions, machine, action, name, file) {
    const { placeOf, declared, fileOfKey, settings, shownOf } = machine;
    if (!action && name || file && action !== 'import') stop('unexpected argument to key.');
    const isSet = (name) => placeOf(name) !== null;
    const variableOf = (name) => `CROSSBIND_${name}`;

    function keysOf() {
        const all = new Map();
        for (const extension of extensions) {
            for (const [name, key] of Object.entries(extension.keys ?? {})) {
                const unknown = Object.keys(key).find((field) => !FIELDS.includes(field));
                if (unknown) stop(`${extension.name}'s key ${name} has ${unknown}, which is none of ${FIELDS.join(', ')}.`);
                if (!key.help) stop(`${extension.name}'s key ${name} says nowhere what it is: help: '…'.`);
                if (all.has(name)) stop(`${all.get(name).extension.name} and ${extension.name} both give the key ${name}.`);
                const strange = (key.settings ?? []).find((one) => !declared.get(one)?.by.includes(extension.name));
                if (strange || !key.settings?.length) stop(`${extension.name}'s key ${name} is made of its own settings: ${strange ? `${strange} is none` : 'it names none'}.`);
                all.set(name, { extension, name, key });
            }
        }
        return all;
    }

    function shown({ name, key }) {
        const set = key.settings.filter(isSet);
        console.log(`${name}: ${key.help}`);
        if (!set.length) console.log(`    none here: ${['create', 'import'].filter((action) => key[action]).map((action) => `crossbind key ${action} ${name}`).join(' or ')}`);
        for (const one of set) console.log(`    ${one} ${shownOf(one)}`);
    }

    // What another machine, as a CI, is given to have the key: a file as its content.
    function exported({ name, key }) {
        const set = key.settings.filter(isSet);
        if (!set.length) stop(`this machine has no key ${name}.`);
        for (const one of set) {
            const value = declared.get(one).one.isFile ? fs.readFileSync(settings[one]).toString('base64') : settings[one];
            console.log(`${variableOf(one)}=${value}`);
        }
        const others = key.settings.filter((one) => !isSet(one) && declared.get(one).one.default === undefined);
        if (others.length) console.warn(`crossbind: not set here: ${others.join(', ')}.`);
    }


    const keys = keysOf();
    if (!action) return [...keys.values()].forEach(shown);
    if (!ACTIONS.includes(action)) stop(`crossbind key takes ${inWords(ACTIONS)}, not ${action}.`);
    const of = [...keys.values()].filter(({ key: one }) => action === 'export' || one[action]).map((one) => one.name);
    const one = keys.get(name) ?? stop(`crossbind key ${action} takes ${of.length ? inWords(of) : 'no key of this project'}${name ? `, not ${name}` : ''}.`);
    if (action === 'export') return exported(one);
    if (!one.key[action]) stop(`${name} has no ${action}: crossbind key ${action} takes ${inWords(of)}.`);
    // Without its file nothing finds the secrets that open it.
    const there = one.key.settings.filter((each) => placeOf(each) && placeOf(each) !== variableOf(each) && !(declared.get(each).one.isSecret && fileOfKey(each)));
    if (there.length) stop(`this machine has a key ${name} already, ${inWords(there, 'and')}: ${there.map((each) => `crossbind config delete ${each}`).join(' and ')} ${there.length > 1 ? 'take' : 'takes'} it away.`);
    if (action === 'import' && !fs.existsSync(file ?? '')) stop(`crossbind key import ${name} takes the key's file${file ? `, and ${file} is none` : ''}.`);
    const work = fs.mkdtempSync(workAt(config, 'keys') + '/key-');
    try {
        const context = services(config, machine, work);
        const made = await one.key[action]({ ...context, ...(file ? { file: upath.resolve(file) } : {}) });
        if (Object.keys(made.settings ?? {}).some(field => !one.key.settings.includes(field))) stop(name + ' returned an undeclared key setting.');
        await keep(machine, one.extension, made, context);
        shown(one);
    } finally {
        fs.rmSync(work, { recursive: true, force: true });
    }
}
