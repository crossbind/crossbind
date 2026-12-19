import { invoke } from '@crossbind/core-app-page';
import { textInput, list } from '@crossbind/extension-native-ui/page';

const inspect = (action = '') => invoke('a11yprobe.desktop', { action });
async function until(label, test) {
    const end = performance.now() + 6000;
    let state;
    do {
        state = await inspect();
        if (test(state)) return;
        await new Promise(resolve => setTimeout(resolve, 40));
    } while (performance.now() < end);
    throw Error(label + ' ' + JSON.stringify(state));
}

export async function checkWindows() {
    const host = document.createElement('div');
    host.innerHTML = '<div style="position:fixed;left:-12px;top:8px;width:240px;height:36px"></div>'
        + '<div style="position:fixed;left:12px;top:60px;width:300px;height:180px"></div>';
    document.body.append(host);
    const session = new AbortController();
    const { signal } = session;
    const events = [], selected = [];
    try {
        const input = await textInput.mount(host.firstElementChild, {
            label: 'Probe name', signal, onMessage: event => events.push(event),
        });
        await until('clipped input', s => s.hit && s.clipped);
        host.firstElementChild.style.left = '24px';
        input.refresh();
        await until('moved input', s => s.hit && !s.clipped);
        const ratio = devicePixelRatio;
        const scaled = Math.abs(ratio - 1.5) < .01 ? 1.25 : 1.5;
        const aligned = value => s => Math.abs(devicePixelRatio - value) < .01 &&
            Math.abs(s.anchorWidth - 240 * value) <= 1 && Math.abs(s.left - 24 * value) <= 1 && s.hit;
        await until('original raster scale', aligned(ratio));
        try {
            await invoke('a11yprobe.desktop', { action: 'scale', ratio: scaled });
            await until('scaled anchor', aligned(scaled));
        } finally {
            await invoke('a11yprobe.desktop', { action: 'restoreScale', ratio });
        }
        await until('restored anchor', aligned(ratio));
        console.log('Windows raster scale', ratio, scaled, ratio);
        await input.focus();
        await until('focus', s => s.focus);
        await inspect('keyboard');
        await until('keyboard input', s => !s.title && events.some(e => e.kind === 'change' && e.value === 'İ'));
        console.log('Windows selection, Unicode and undo passed', JSON.stringify(await inspect('ime')));
        await inspect('compose');
        await until('composition', s => s.title === 'Plan 🧩' && events.some(e => e.kind === 'change' && e.value === s.title));
        if (events.some(e => e.kind === 'submit')) throw Error('Submitted during composition');
        await inspect('submit');
        await until('commit', s => !s.title && events.some(e => e.kind === 'submit' && e.value === 'Plan 🧩'));
        if (events.filter(e => e.kind === 'submit').length !== 1) throw Error('Duplicate submit');
        await inspect('tab');
        await until('return to WebView2', s => !s.focus && events.some(e => e.kind === 'blur'));
        const items = title => ({ length: 10000, at: index => ({
            id: String(index), title: title && index === 5000 ? title : 'Item ' + index,
        }) });
        const rows = await list.mount(host.lastElementChild, {
            label: 'Rows', items: items(), signal, onSelect: (id, index) => selected.push([id, index]),
        });
        await until('bounded list', s => s.rows > 0 && s.rows <= 450 && s.current === 'Item 0');
        await rows.scrollTo(5000);
        await until('jump', s => s.rows <= 450 && s.current === 'Item 5000');
        await inspect('select');
        await until('selection', () => selected.length === 1 && selected[0][0] === '5000' && selected[0][1] === 5000);
        await rows.applyChange(items('Renamed'), { type: 'update', index: 5000 });
        await until('patch', s => s.current === 'Renamed');
        await rows.scrollTo(9999);
        await until('last window', s => s.rows <= 450 && Number(s.current.slice(5)) > 9900);
    } finally {
        session.abort();
        host.remove();
    }
    await until('unmounted', s => !s.rows && !s.fieldWidth);
}
