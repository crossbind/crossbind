import { createApp } from 'vue';
import { mount, unmount } from 'svelte';
import VueItems from './Items.vue';
import SvelteItems from './Items.svelte';
import { probe as reactProbe } from '../react-probe.jsx';

export function probe(name, target, report) {
    if (name === 'React') return reactProbe(target, report);
    if (name === 'Vue') {
        const app = createApp(VueItems, { report });
        const instance = app.mount(target);
        return { change: instance.change, close: () => app.unmount() };
    }
    const instance = mount(SvelteItems, { target, props: { report } });
    return { change: instance.change, close: () => unmount(instance) };
}
