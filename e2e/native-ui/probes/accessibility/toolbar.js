import { device, invoke } from '@crossbind/core-app-page';
import { actions, controls, list } from '@crossbind/extension-native-ui/page';

async function waitFor(label, test) {
    const end = performance.now() + 5000;
    do {
        if (await test()) return;
        await new Promise(resolve => setTimeout(resolve, 30));
    } while (performance.now() < end);
    throw Error(label);
}

export async function checkToolbar(dispose, options) {
    const probe = (click = false) => invoke('a11yprobe.toolbar', { click });
    const mapped = async () => (await probe()) === 'mapped';
    const absent = async () => (await probe()) === 'absent';
    await waitFor('initial layout', mapped);
    const duplicate = await controls.mount(options, () => {}).then(stop => { stop(); return true; }, () => false);
    if (duplicate) throw Error('Duplicate toolbar accepted');
    dispose();
    await waitFor('release', absent);
    const events = [];
    const stop = await controls.mount(options, ({ kind, id }) => events.push(kind + ':' + id));
    try {
        await waitFor('remount', mapped);
        await probe(true);
        await waitFor('tab and action delivery', () => events.join(',') === 'tab:saved,action:edit');
    } finally { stop(); }
    await waitFor('cleanup', absent);
    if (device.platform !== 'linux') return;
    const width = innerWidth;
    const sideEvents = [];
    const release = await controls.mount({
        ...options, tabs: [...options.tabs, { id: 'recent', title: 'Recent' }],
    }, ({ kind, id }) => sideEvents.push(kind + ':' + id));
    try {
        await waitFor('sidebar', async () => await probe() === 'side' && innerWidth < width);
        await probe(true);
        await waitFor('sidebar events', () => sideEvents.join(',') === 'tab:saved,action:edit');
    } finally { release(); }
    await waitFor('restored width', async () => await absent() && innerWidth === width);
    const choices = (select = false) => invoke('a11yprobe.choices', { select });
    const items = Array.from({ length: 10000 }, (_, i) => ({ id: String(i), title: 'Record ' + (i + 1) }));
    const result = list.open({ title: 'Records', items });
    await waitFor('open chooser', async () => (await choices()) === 'open');
    await choices(true);
    if (await result !== '9999') throw Error('Filtered selection lost its id');
    const abort = new AbortController();
    const action = actions.show({ title: 'Actions', items: items.slice(0, 2), signal: abort.signal });
    await waitFor('open actions', async () => (await choices()) === 'open');
    abort.abort();
    if (!await action.then(() => false, reason => reason.name === 'AbortError')) throw Error('Abort ignored');
    await waitFor('dismiss', async () => (await choices()) === 'absent');
}
