// The archive Xcode makes of the app's project, which the App Store takes.
import fs from 'node:fs';
import path from 'node:path';
import { spawnSync } from 'node:child_process';
import { xcodebuild as runXcodebuild } from '../actions/xcodebuild.js';

const archivedApp = (api, archive) => `${archive}/Products/Applications/${api.project.name}.app`;
const xcodebuild = (api, what, args, log, facts) => runXcodebuild(what, args, { log: `${api.workDir}/${log}`, facts, causes: [] });

// The entitlements files the Xcode project names: the app's, or null without one, and those of the targets of Apple's
// app extensions of its, which crossbind writes in targets/<name>/, by their names.
function projectEntitlements(api, project) {
    const settings = fs.readFileSync(`${project}/${api.project.name}.xcodeproj/project.pbxproj`, 'utf8');
    const files = [...settings.matchAll(/"?CODE_SIGN_ENTITLEMENTS"?\s*=\s*"?([^";]+)"?;/g)].map(([, file]) => file.replace('$(SRCROOT)/', ''));
    const targetOf = (file) => file.match(/^targets\/([^/]+)\//)?.[1];
    const app = files.find((file) => !targetOf(file));
    return {
        app: app ? path.resolve(project, app) : null,
        targets: Object.fromEntries(files.filter(targetOf).map((file) => [targetOf(file), path.resolve(project, file)])),
    };
}

// Signs an archived app ad hoc, which takes no certificate: its frameworks and the app extensions of its PlugIns first,
// then the app. Each signature carries its bundle's entitlements to the upload, which an unsigned bundle would lose, and
// the upload replaces them with its distribution ones.
function signAdHoc(app, entitlements) {
    const inside = (folder) => (fs.existsSync(`${app}/${folder}`) ? fs.readdirSync(`${app}/${folder}`).sort().map((name) => `${app}/${folder}/${name}`) : []);
    const sign = (code, file) => {
        const withEntitlements = file ? ['--entitlements', file, '--generate-entitlement-der'] : [];
        const result = spawnSync('codesign', ['--force', '--sign', '-', '--timestamp=none', ...withEntitlements, code], { encoding: 'utf8' });
        if (result.error || result.status !== 0) {
            throw new Error(`crossbind: codesign could not sign ${code} ad hoc: ${(result.stderr || result.error?.message || '').trim()}`);
        }
    };
    inside('Frameworks').forEach((code) => sign(code, null));
    inside('PlugIns').forEach((code) => sign(code, entitlements.targets[path.basename(code, '.appex')] ?? null));
    sign(app, entitlements.app);
}

// Archives the app of the iOS Xcode project crossbind wrote unsigned, then signs it ad hoc with the entitlements the
// project names. The upload signs it for distribution, so the archive needs no development certificate, profile, device
// or Apple account.
export function archiveIosApp(api, project, { facts }) {
    const { name } = api.project;
    const archive = `${api.workDir}/${name}.xcarchive`;
    fs.rmSync(archive, { recursive: true, force: true });
    fs.mkdirSync(api.workDir, { recursive: true });
    xcodebuild(api, 'the archive', [
        'archive', '-project', `${project}/${name}.xcodeproj`, '-scheme', name, '-configuration', 'Release', '-destination', 'generic/platform=iOS',
        '-archivePath', archive, 'CODE_SIGNING_ALLOWED=NO',
    ], 'archive.log', facts);
    signAdHoc(archivedApp(api, archive), projectEntitlements(api, project));
    return archive;
}

// The prebuilt frameworks crossbind puts in an app, as Hermes, leave their dSYMs out of the archive, which App Store
// Connect asks for.
export function addDsyms(archive, dsyms) {
    dsyms.forEach((dsym) => fs.cpSync(dsym, `${archive}/dSYMs/${path.basename(dsym)}`, { recursive: true }));
}
