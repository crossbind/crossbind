import fs from 'node:fs';
import path from 'node:path';
import { spawnSync } from 'node:child_process';
import { privacyCategories, xcodebuild } from './kit.js';
import { uploadArchive as sendArchive } from '@crossbind/core-store-kit';

export const uploadArchive = (api, archive, options) => sendArchive({ log: api.log, warn: api.warn, isGuided: api.isGuided, workDir: api.workDir, apple: { xcodebuild } }, archive, options);

// The app an archive holds, whoever made it.
const archivedApp = (archive) => {
    const folder = `${archive}/Products/Applications`;
    return `${folder}/${fs.readdirSync(folder).find((name) => name.endsWith('.app'))}`;
};

export const archivedBinary = (archive) => `${archivedApp(archive)}/${path.basename(archivedApp(archive), '.app')}`;

export function assertArchiveIdentity(archive, id, version, number) {
    const file = path.join(archivedApp(archive), 'Info.plist');
    const result = spawnSync('plutil', ['-convert', 'json', '-o', '-', file], { encoding: 'utf8' });
    if (result.status !== 0) throw new Error('crossbind: cannot read the staged app’s Info.plist.');
    const info = JSON.parse(result.stdout);
    if (info.CFBundleIdentifier !== id || info.CFBundleShortVersionString !== version || String(info.CFBundleVersion) !== String(number)) {
        throw new Error('crossbind: the staged iOS app has a different bundle ID, version or build number.');
    }
}

// The reasons the privacy manifest of an archived bundle gives, by category: what App Store Connect reads, whatever the
// config the build read said.
function privacyOf(bundle) {
    const manifest = `${bundle}/PrivacyInfo.xcprivacy`;
    if (!fs.existsSync(manifest)) return {};
    const result = spawnSync('plutil', ['-convert', 'json', '-o', '-', manifest], { encoding: 'utf8' });
    if (result.status !== 0) throw new Error(`crossbind: cannot read ${manifest}: ${result.stderr || result.error?.message}`);
    const names = Object.fromEntries(Object.entries(privacyCategories).map(([name, { type }]) => [type, name]));
    return Object.fromEntries((JSON.parse(result.stdout).NSPrivacyAccessedAPITypes ?? [])
        .filter(({ NSPrivacyAccessedAPIType: type }) => Object.hasOwn(names, type))
        .map(({ NSPrivacyAccessedAPIType: type, NSPrivacyAccessedAPITypeReasons: reasons }) => [names[type], reasons]));
}

export const archivedPrivacy = (archive) => privacyOf(archivedApp(archive));

// The app extensions of the archived app's PlugIns, the targets of its extensions', each with its binary and the reasons
// its own privacy manifest gives.
export function archivedTargets(archive) {
    const plugIns = `${archivedApp(archive)}/PlugIns`;
    if (!fs.existsSync(plugIns)) return [];
    return fs.readdirSync(plugIns).filter((file) => file.endsWith('.appex')).sort().map((file) => {
        const name = path.basename(file, '.appex');
        return { name, binary: `${plugIns}/${file}/${name}`, privacy: privacyOf(`${plugIns}/${file}`) };
    });
}

// The prebuilt frameworks crossbind puts in an app, as Hermes, leave their dSYMs out of the archive, which App Store

export { addDsyms } from '@crossbind/extension-app/store';
