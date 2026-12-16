// The key that signs Windows programs, in the settings of whoever packs or makes one, and how it goes to the script that signs:
// what the windows platform's package gives.
import fs from 'node:fs';
import path from 'node:path';

export const WINDOWS_KEY = {
    WINDOWS_SIGNING_STORETYPE: { help: 'the kind of key that signs a Windows app, as jsign names it' },
    WINDOWS_SIGNING_KEYSTORE: { help: 'its file, or its name at the cloud\'s key service' },
    WINDOWS_SIGNING_ALIAS: { help: 'the key\'s name in it' },
    WINDOWS_SIGNING_STOREPASS: { help: 'its password', isSecret: true },
    WINDOWS_SIGNING_KEYPASS: { help: 'the key\'s own password', isSecret: true },
    WINDOWS_SIGNING_CERTFILE: { help: 'its certificates, where the key comes without them', isFile: true },
    WINDOWS_SIGNING_TSAURL: { help: 'the server that says when a program was signed' },
};
// The store types of the image's jsign 7.6: files, which the container reads mounted, cloud key services, and hardware
// tokens, which it does not reach.
export const FILE_STORES = ['PKCS12', 'JKS', 'JCEKS'];
const CLOUDS = ['AWS', 'AZUREKEYVAULT', 'DIGICERTONE', 'ESIGNER', 'GARASIGN', 'GOOGLECLOUD', 'HASHICORPVAULT', 'ORACLECLOUD', 'SIGNPATH', 'SIGNSERVER', 'TRUSTEDSIGNING'];
const TOKENS = ['PKCS11', 'CRYPTOCERTUM', 'ETOKEN', 'NITROKEY', 'OPENPGP', 'OPENSC', 'PIV', 'YUBIKEY'];
const TYPE = 'WINDOWS_SIGNING_STORETYPE';
const FILE = 'WINDOWS_SIGNING_KEYSTORE';
const variable = (name) => `CROSSBIND_${name}`;

// Null without a key. Else the script that signs the files it is given where Windows programs are made, and what a run needs for it:
// files by their paths, all else in the environment alone.
export function windowsSigner(settings) {
    const values = Object.fromEntries(Object.keys(WINDOWS_KEY).map((name) => [name, settings[name]]).filter(([, value]) => value));
    const names = Object.keys(values);
    const type = values[TYPE]?.toUpperCase();
    if (!type) {
        if (names.length) throw new Error(`crossbind: ${names.map(variable).join(' and ')} ${names.length > 1 ? 'are' : 'is'} set without ${variable(TYPE)}, the kind of key jsign signs a Windows app with.`);
        return null;
    }
    if (TOKENS.includes(type)) throw new Error(`crossbind: ${variable(TYPE)} ${type} is a hardware token, which crossbind's windows container does not reach. Sign with a cloud's key service, as Azure Artifact Signing (TRUSTEDSIGNING) or Azure Key Vault (AZUREKEYVAULT), or with a PKCS#12 file.`);
    if (![...FILE_STORES, ...CLOUDS].includes(type)) throw new Error(`crossbind: ${variable(TYPE)} ${type} is no store type jsign takes: ${[...FILE_STORES, ...CLOUDS].join(', ')}.`);
    const files = {};
    const required = FILE_STORES.includes(type) ? [FILE] : [];
    if (values.WINDOWS_SIGNING_CERTFILE) required.push('WINDOWS_SIGNING_CERTFILE');
    for (const key of required) {
        files[key] = path.resolve(values[key] ?? '');
        if (!values[key] || !fs.statSync(files[key], { throwIfNoEntry: false })?.isFile()) throw new Error(`crossbind: ${variable(key)} names ${values[key] ? files[key] : 'nothing'}, which is no file.`);
    }
    const asVariables = (entries) => Object.fromEntries(entries.map(([name, value]) => [variable(name), value]));
    return {
        script: path.resolve(import.meta.dirname, './jsign.sh'),
        options: { env: asVariables(Object.entries(files)), mounts: Object.values(files).map((host) => ({ host, isReadOnly: true, temporary: true })), secrets: asVariables(Object.entries(values).filter(([name]) => !files[name])) },
    };
}
