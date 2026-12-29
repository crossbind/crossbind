import { events } from '@crossbind/extension-app/page';
import { updater } from '@crossbind/extension-updater/page';
// A bound header would bring it, whose SWIG the project does not need.
import '/crossbind.js';

// A page says which version it is and that it is ready, then installs what the server offers until it offers nothing.
const say = (word, value) => console.log(`${word} ${JSON.stringify(value)}`);
const { version, restart } = globalThis.plan;

await globalThis.Crossbind.initNative();
say('SHOWN', version);
await updater.ready();
say('TAKEN', await events.held('updater.taken-back'));

async function installed() {
    const update = await updater.check();
    if (update) await updater.install({ restart });
    return update;
}
for (let update = {}; update;) {
    try {
        update = await installed();
        say('TRIED', update);
        // The new page is on its way to take this one's place.
        if (update && restart) await new Promise(() => {});
    } catch (error) {
        say('TRIED', error.message);
    }
}
console.log('SETTLED');
