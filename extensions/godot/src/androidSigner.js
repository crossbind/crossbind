// The key that signs a release for Android: Godot's own, which its environment or the export preset names, else crossbind's
// upload key, which Godot takes from its environment.
import fs from 'node:fs';
import path from 'node:path';
import { releaseKey } from '@crossbind/extension-android-key/signing';
import { parseConfig } from './configFile.js';

const RELEASE = 'GODOT_ANDROID_KEYSTORE_RELEASE_';
// Where Godot's editor keeps a preset's secrets, out of export_presets.cfg.
const CREDENTIALS = '.godot/export_credentials.cfg';

function hasGodotKey({ project, preset }) {
    const file = path.join(project.root, CREDENTIALS);
    const kept = fs.existsSync(file) ? parseConfig(fs.readFileSync(file, 'utf8'))[`${preset.section}.options`] : null;
    return Boolean(process.env[`${RELEASE}PATH`] || kept?.['keystore/release'] || preset.options['keystore/release']);
}

// Godot signs a debug export with the editor's debug key.
export const hasKey = ({ project, preset, settings, buildType }) => buildType === 'debug' || hasGodotKey({ project, preset }) || Boolean(releaseKey(settings)?.isOpen);

// What Godot's run needs for crossbind's key: null where Godot has its own, or none is to be had.
export function androidSigner({ project, preset, settings, buildType }) {
    if (buildType === 'debug' || hasGodotKey({ project, preset }) || !releaseKey(settings)?.isOpen) return null;
    const { ANDROID_KEYSTORE: keystore, ANDROID_KEY_ALIAS: alias, ANDROID_KEYSTORE_PASSWORD: password, ANDROID_KEY_PASSWORD: own } = settings;
    if (own && own !== password) {
        throw new Error(`crossbind: Godot opens a keystore and its key with one password, and the upload key of ${keystore} has its own, CROSSBIND_ANDROID_KEY_PASSWORD: give both the same with keytool -keypasswd.`);
    }
    return { env: { [`${RELEASE}PATH`]: keystore, [`${RELEASE}USER`]: alias }, secrets: { [`${RELEASE}PASSWORD`]: password } };
}
