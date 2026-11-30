// crossbind app dev's watch of a project's Rollup or Rolldown, which have no dev server: the tool's own watch of the config
// the project has, which rebuilds the page as the files the tool and its plugins know change. Each round's start and end
// go to crossbind's session over IPC, the end with or without an error, and the round waits for the reply, which comes
// once the session has kept the page, as the tool builds no more until the round ends. Edits settle as in crossbind's own
// watch before a round, unless the config says how long, so a save of several files makes one round.
// Usage: node watch.js <rollup.config.* or rolldown.config.*>
import { createRequire } from 'node:module';
import path from 'node:path';
import { pathToFileURL } from 'node:url';

const SETTLE_MS = 100;
const config = path.resolve(process.argv[2]);
const configName = path.basename(config);
const isRolldown = configName.startsWith('rolldown.config.');
// The project's own Rollup or Rolldown, beside its config.
const own = createRequire(config);
const imported = (name) => import(pathToFileURL(own.resolve(name)).href);

// Rollup's options, as `rollup -c` loads them, each with the list of its outputs.
async function rollupOptions() {
    const { loadConfigFile } = await imported('rollup/loadConfigFile');
    const { options, warnings } = await loadConfigFile(config, {});
    warnings.flush();
    return options;
}

// Rolldown's, as `rolldown -c` loads them: the config exports them, a list of them, or a function of the command line's
// options, here none, that gives either; and an option has one output, a list of them or none.
async function rolldownOptions() {
    const { loadConfig } = await imported('rolldown/config');
    const exported = await loadConfig(config);
    const given = await (typeof exported === 'function' ? exported({}) : exported);
    if (typeof given !== 'object' || given === null) {
        console.error(`crossbind: ${configName} exports no options for Rolldown: an object of them, a list of such, or a function that gives either.`);
        process.exit(1);
    }
    return [given].flat().map((option) => ({ ...option, output: [option.output ?? {}].flat() }));
}

const kept = () => new Promise((resolve) => {
    process.once('message', resolve);
});

const { watch } = await imported(isRolldown ? 'rolldown' : 'rollup');
const options = await (isRolldown ? rolldownOptions() : rollupOptions());
// Where an output that names neither its folder nor its file goes: Rolldown writes it to dist, and Rollup nowhere.
const unnamed = isRolldown ? 'dist' : '.';
// crossbind serves the page of one folder, which a config whose outputs go to more than one does not name.
const folders = new Set(options.flatMap((option) => option.output).map((output) => path.resolve(output.dir ?? (output.file ? path.dirname(output.file) : unnamed))));
if (folders.size > 1) {
    console.error(`crossbind: crossbind app dev serves the page of one folder, and ${configName}'s outputs go to ${[...folders].join(', ')}: give the app's page a config of its own.`);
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
