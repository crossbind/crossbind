import { invoke } from '@crossbind/core-app-page';
import { probe } from '../adapters.js';

const inspect = (action = 'adapter') => invoke('a11yprobe.desktop', { action });
export async function checkAdapters() {
    for (const name of ['React', 'Vue', 'Svelte']) {
        const host = document.createElement('div');
        host.style.cssText = 'position:fixed;inset:0';
        document.body.appendChild(host);
        const events = [];
        async function until(step, test) {
            const end = performance.now() + 4000;
            let state;
            do {
                state = await inspect();
                if (test(state)) return;
                await new Promise(resolve => setTimeout(resolve, 35));
            } while (performance.now() < end);
            throw Error(name + ' ' + step + ' ' + JSON.stringify({ state, events }));
        }
        const app = probe(name, host, value => events.push(value));
        try {
            await until('mount', s => s.buttons === 1 && s.initial && s.ordered);
            await inspect('adapterTrack');
            app.change('Updated', 'handled');
            await until('patch', s => s.updated && s.same);
            await inspect('adapterPress');
            await until('press', s => s.updated && s.same && s.reversed);
            if (events.join() !== (name === 'React' ? 'mounted' : 'handled'))
                throw Error(name + ' unexpected events ' + JSON.stringify(events));
        } finally {
            await app.close();
            host.remove();
        }
        await until('dispose', s => !s.alive && !s.buttons && !s.updated);
        if (name === 'React' && events.join() !== 'mounted,removed') throw Error('React cleanup failed');
    }
}
