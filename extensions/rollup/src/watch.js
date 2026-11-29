// crossbind app dev's watch of a project's Rollup, which has no dev server: Rollup's own watch of the config the project
// has, which rebuilds the page as the files Rollup and its plugins know change. Each round's start and end go to
// crossbind's session over IPC, the end with or without an error, and the round waits for the reply, which comes once
// the session has kept the page, as Rollup builds no more until the round ends. Edits settle as in crossbind's own watch before a round,
// unless the config says how long, so a save of several files makes one round.
// Usage: node watch.js <rollup.config.*>
import { createRequire } from 'node:module';
import path from 'node:path';
import { pathToFileURL } from 'node:url';

const SETTLE_MS = 100;
const config = path.resolve(process.argv[2]);
// The project's own Rollup, beside its config.
const own = createRequire(config);
const imported = (name) => import(pathToFileURL(own.resolve(name)).href);
const { watch } = await imported('rollup');
const { loadConfigFile } = await imported('rollup/loadConfigFile');

const kept = () => new Promise((resolve) => {
    process.once('message', resolve);
});

const { options, warnings } = await loadConfigFile(config, {});
warnings.flush();
// crossbind serves the page of one folder, which a config whose outputs go to more than one does not name.
const folders = new Set(options.flatMap((option) => option.output).map((output) => path.resolve(output.dir ?? path.dirname(output.file ?? '.'))));
if (folders.size > 1) {
    console.error(`crossbind: crossbind app dev serves the page of one folder, and ${path.basename(config)}'s outputs go to ${[...folders].join(', ')}: give the app's page a config of its own.`);
    process.exit(1);
}
const watcher = watch(options.map((option) => (option.watch === false ? option : { ...option, watch: { buildDelay: SETTLE_MS, ...option.watch } })));
let hasFailed = false;
watcher.on('event', async (event) => {
    if (event.code === 'START') {
        hasFailed = false;
        process.send({ type: 'start' });
    }
    if (event.code === 'ERROR') {
        hasFailed = true;
        console.error(event.error?.message ?? event.error);
    }
    if (event.code === 'BUNDLE_END' || event.code === 'ERROR') await event.result?.close();
    if (event.code !== 'END') return;
    const reply = kept();
    process.send({ type: 'round', ok: !hasFailed });
    await reply;
});
// The session that ended takes the watch with it.
process.on('disconnect', () => watcher.close().then(() => process.exit(0)));
