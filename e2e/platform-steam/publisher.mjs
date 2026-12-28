import { execFileSync } from 'node:child_process';
import fs from 'node:fs';
import { basename, dirname, join } from 'node:path';
import { id, takes, writeSteamPreview } from './preview.mjs';
import { runSteamPreview } from './official.mjs';

// Pin the local test executable. The publisher's run helper would inherit the caller's environment.
export function checkSteamCmd(script, { appId, depots }) {
    const cwd = dirname(script);
    const fake = join(import.meta.dirname, 'fake-steamcmd.mjs');
    execFileSync(process.execPath, [fake, '+run_app_build', basename(script), '+quit'], {
        cwd, env: {}, stdio: 'pipe', timeout: 30000,
    });
    const report = join(cwd, 'output/preview.json');
    const result = JSON.parse(fs.readFileSync(report, 'utf8'));
    if (result.appId !== appId || result.depots.length !== Object.keys(depots).length
        || !result.depots.every(({ target, depotId, files }) => depots[target] === depotId && files.length)) {
        throw new Error('SteamCMD simulator reported a different app or depot.');
    }
    return report;
}

// Only the optional release simulator can issue a synthetic BuildID.
export default function steamPreview({ appId, depots, release, steamcmd, root = import.meta.dirname }, simulator) {
    if (steamcmd && (simulator || release)) throw new Error('SteamCMD preview cannot release or simulate a build.');
    return {
        name: 'steam-preview', contract: 13, root,
        publisher: {
            store: steamcmd ? 'SteamCMD preview' : 'Steam offline preview',
            takes,
            async check({ command, product: { version } }) {
                id(appId, 'AppID');
                if (command !== 'release') return;
                if (!simulator) throw new Error('A SteamCMD preview cannot release builds.');
                const buildId = id(release?.buildId, 'BuildID');
                const branch = release.branch;
                if (typeof branch !== 'string' || !/^[a-z0-9_-]+$/.test(branch) || branch === 'default') {
                    throw new Error('Choose an explicit Steam branch. The default branch is named public.');
                }
                const build = await simulator.build(appId, buildId);
                if (!version || build?.appId !== appId || build.buildId !== buildId || build.version !== version) {
                    throw new Error('Steam BuildID does not match this app and version.');
                }
                const current = await simulator.branch(appId, branch);
                if (current?.appId !== appId || current.branch !== branch) throw new Error('Steam branch mismatch.');
                return { session: { appId, buildId, branch, active: current.buildId === buildId } };
            },
            async upload(context) {
                if (steamcmd) {
                    const result = runSteamPreview(context, { appId, depots }, steamcmd);
                    for (const report of result.reports) context.log('SteamCMD preview manifest ' + report);
                    return result;
                }
                const script = writeSteamPreview(context, { appId, depots });
                const report = checkSteamCmd(script, { appId, depots });
                context.log('Offline SteamCMD simulation report ' + report);
                if (!simulator) return { appId, script, report };
                const { version } = context.product;
                const buildId = id(await simulator.recordPreview({ appId, version, script }), 'BuildID');
                context.log(`Steam preview recorded simulated BuildID ${buildId}.`);
                return { appId, buildId };
            },
            async release({ session: { active, buildId, branch }, log }) {
                if (!active) {
                    const status = await simulator.requestRelease({ appId, buildId, branch });
                    // SetAppBuildLive v2 returns 201 while the mobile confirmation is outstanding.
                    if (status === 201) {
                        log(`Steam simulation awaiting approval for BuildID ${buildId} on ${branch}.`);
                        return { pending: true };
                    }
                    if (status !== 200) throw new Error('Steam simulation rejected the release.');
                    const current = await simulator.branch(appId, branch);
                    if (current?.appId !== appId || current.branch !== branch || current.buildId !== buildId) {
                        throw new Error('Steam simulation did not confirm the requested release.');
                    }
                }
                log(`Steam simulation confirmed BuildID ${buildId} on ${branch}.`);
                return { pending: false };
            },
        },
    };
}
