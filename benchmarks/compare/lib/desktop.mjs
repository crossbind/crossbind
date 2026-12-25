import path from 'node:path';
import { APPS, NAME, installTools } from './desktop-apps.mjs';
import { inTurns } from './exec.mjs';
import { buildFootprint, openApp } from './open-app.mjs';
import { folderOf, only, remove, scaffold, sizeOf } from './project.mjs';

export default async function measure({ rounds, builds, ready, log }) {
    if (process.platform !== 'darwin') throw new Error('the desktop apps are measured on macOS');
    const names = Object.keys(APPS);
    const work = (name) => path.join(folderOf('desktop', name), NAME);
    const footprint = await buildFootprint(folderOf('desktop', 'tools'));
    await installTools();
    const open = (name) => openApp(path.join(work(name), APPS[name].app), { log: path.join(folderOf('desktop', name), 'app.log'), footprint, env: APPS[name].openEnv });
    const build = async (name) => {
        remove(work(name), APPS[name].outputs);
        return (await APPS[name].build(work(name))).ms;
    };

    for (const name of names) await scaffold(work(name), APPS[name].generator, [NAME, ...APPS[name].template], APPS[name].env?.(work(name)));
    // The first build of each also downloads what the tool needs. They run one at a time: with all of them at once, a run
    // ended with a disk image too small for its app.
    for (const name of names) {
        await APPS[name].setUp(work(name));
        log(`${name}: first build in ${await build(name)} ms`);
    }

    await ready();
    const built = await inTurns(names, builds, build);
    log(`built: ${JSON.stringify(built)}`);
    // Every app opens once unmeasured first, as macOS checks a new app on its first launch.
    for (const name of names) await open(name);
    await ready();
    const opened = await inTurns(names, rounds, open);
    log(`opened: ${JSON.stringify(opened)}`);
    return {
        versions: Object.assign({}, ...names.map((name) => APPS[name].versions(work(name)))),
        runs: Object.fromEntries(names.map((name) => [name, {
            appSize: sizeOf(only(work(name), APPS[name].installer)),
            memory: opened[name].map(({ memory }) => memory),
            startup: opened[name].map(({ startup }) => startup),
            build: built[name],
        }])),
    };
}
